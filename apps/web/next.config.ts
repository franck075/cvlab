import type { NextConfig } from "next";

const API_URL = process.env.NEXT_PUBLIC_API_URL || "http://localhost:3001";

const nextConfig: NextConfig = {
  // Transpile workspace packages
  transpilePackages: ["@cvlab/database", "@cvlab/types"],

  // Image optimization
  images: {
    remotePatterns: [
      { protocol: "https", hostname: "lh3.googleusercontent.com" }, // Google OAuth avatars
      { protocol: "https", hostname: "res.cloudinary.com" },        // Cloudinary uploads
      { protocol: "https", hostname: "avatars.githubusercontent.com" },
    ],
  },

  // Proxy API calls from /api/nest/* to NestJS backend
  // This avoids CORS issues in development
  async rewrites() {
    return [
      {
        source: "/api/nest/:path*",
        destination: `${API_URL}/api/:path*`,
      },
    ];
  },

  // Security headers
  async headers() {
    return [
      {
        source: "/(.*)",
        headers: [
          { key: "X-Frame-Options", value: "DENY" },
          { key: "X-Content-Type-Options", value: "nosniff" },
          { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
          { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=()" },
        ],
      },
    ];
  },

  // Logging
  logging: {
    fetches: {
      fullUrl: true,
    },
  },

  // Server external packages (Prisma for NextAuth adapter)
  serverExternalPackages: ["@prisma/client", "bcryptjs"],
};

export default nextConfig;
