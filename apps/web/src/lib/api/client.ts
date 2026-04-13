'use client';

const API_BASE = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:3001';
const API_PREFIX = '/api';

export class ApiError extends Error {
  constructor(
    public statusCode: number,
    message: string,
    public details?: unknown,
  ) {
    super(message);
    this.name = 'ApiError';
  }
}

// Cache the JWT token to avoid fetching on every request
let cachedToken: string | null = null;
let tokenExpiresAt = 0;

async function getAuthToken(): Promise<string | null> {
  // Return cached token if still valid (with 5min buffer)
  if (cachedToken && Date.now() < tokenExpiresAt - 5 * 60 * 1000) {
    return cachedToken;
  }

  try {
    const res = await fetch('/api/auth/token');
    if (!res.ok) {
      cachedToken = null;
      return null;
    }
    const { token } = await res.json();
    cachedToken = token;
    // Token is valid for 30 days, cache for 1 hour
    tokenExpiresAt = Date.now() + 60 * 60 * 1000;
    return token;
  } catch {
    cachedToken = null;
    return null;
  }
}

// Clear token cache on logout
export function clearTokenCache() {
  cachedToken = null;
  tokenExpiresAt = 0;
}

async function request<T>(
  path: string,
  options: RequestInit & { params?: Record<string, string | number | undefined> } = {},
): Promise<T> {
  const { params, ...fetchOptions } = options;

  let url = `${API_BASE}${API_PREFIX}${path}`;

  if (params) {
    const searchParams = new URLSearchParams();
    for (const [key, value] of Object.entries(params)) {
      if (value !== undefined && value !== '') {
        searchParams.set(key, String(value));
      }
    }
    const qs = searchParams.toString();
    if (qs) url += `?${qs}`;
  }

  const token = await getAuthToken();
  const headers: Record<string, string> = {
    'Content-Type': 'application/json',
    ...(fetchOptions.headers as Record<string, string>),
  };
  if (token) {
    headers['Authorization'] = `Bearer ${token}`;
  }

  const response = await fetch(url, {
    ...fetchOptions,
    headers,
  });

  if (!response.ok) {
    let errorMessage = 'Une erreur est survenue';
    let details: unknown;
    try {
      const errorBody = await response.json();
      errorMessage = typeof errorBody.message === 'string'
        ? errorBody.message
        : Array.isArray(errorBody.message)
          ? errorBody.message[0]
          : errorMessage;
      details = errorBody;
    } catch {
      // body not JSON
    }

    // Clear token on 401 (expired/invalid)
    if (response.status === 401) clearTokenCache();

    throw new ApiError(response.status, errorMessage, details);
  }

  if (response.status === 204) return {} as T;

  const json = await response.json();
  return json.data !== undefined ? json.data : json;
}

export const api = {
  get: <T>(path: string, params?: Record<string, string | number | undefined>) =>
    request<T>(path, { method: 'GET', params }),

  post: <T>(path: string, body?: unknown) =>
    request<T>(path, { method: 'POST', body: body ? JSON.stringify(body) : undefined }),

  patch: <T>(path: string, body?: unknown) =>
    request<T>(path, { method: 'PATCH', body: body ? JSON.stringify(body) : undefined }),

  delete: <T>(path: string) =>
    request<T>(path, { method: 'DELETE' }),
};
