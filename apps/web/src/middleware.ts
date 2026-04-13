import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";

// Routes protégées qui nécessitent une authentification
const protectedRoutes = ["/dashboard"];

// Routes admin qui nécessitent le rôle ADMIN ou SUPERADMIN
const adminRoutes = ["/admin"];

// Routes d'authentification (redirigent vers dashboard si déjà connecté)
const authRoutes = ["/auth/signin", "/auth/signup"];

export function middleware(request: NextRequest) {
  const { pathname } = request.nextUrl;

  // Récupérer le token de session NextAuth
  const sessionToken = request.cookies.get("authjs.session-token")?.value ||
                       request.cookies.get("__Secure-authjs.session-token")?.value;

  const isAuthenticated = !!sessionToken;

  // Vérifier si c'est une route protégée
  const isProtectedRoute = protectedRoutes.some((route) =>
    pathname.startsWith(route)
  );

  // Vérifier si c'est une route admin
  const isAdminRoute = adminRoutes.some((route) =>
    pathname.startsWith(route)
  );

  // Vérifier si c'est une route d'authentification
  const isAuthRoute = authRoutes.some((route) => pathname.startsWith(route));

  // Rediriger vers la page de connexion si non authentifié sur une route protégée
  if (isProtectedRoute && !isAuthenticated) {
    const signInUrl = new URL("/auth/signin", request.url);
    signInUrl.searchParams.set("callbackUrl", pathname);
    return NextResponse.redirect(signInUrl);
  }

  // Pour les routes admin, vérifier l'authentification
  // Note: La vérification du rôle ADMIN se fait côté serveur dans les pages/API
  // car le middleware n'a pas accès aux données de session complètes
  if (isAdminRoute && !isAuthenticated) {
    const signInUrl = new URL("/auth/signin", request.url);
    signInUrl.searchParams.set("callbackUrl", pathname);
    return NextResponse.redirect(signInUrl);
  }

  // Rediriger vers le dashboard si déjà authentifié sur une route d'authentification
  if (isAuthRoute && isAuthenticated) {
    return NextResponse.redirect(new URL("/dashboard", request.url));
  }

  return NextResponse.next();
}

export const config = {
  matcher: [
    /*
     * Match all request paths except:
     * - api routes
     * - _next/static (static files)
     * - _next/image (image optimization files)
     * - favicon.ico
     * - public files
     */
    "/((?!api|_next/static|_next/image|favicon.ico|.*\\..*|_next).*)",
  ],
};
