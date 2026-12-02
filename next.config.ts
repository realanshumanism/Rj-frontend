import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "res.cloudinary.com",
      },
      {
        protocol: "https",
        hostname: "commondatastorage.googleapis.com",
      },
    ],
  },
  async rewrites() {
    const backendApi = (
      process.env.NEXT_PUBLIC_API_URL || "http://localhost:5000/api/v1"
    ).replace(/\/+$/, "");
    return [
      {
        source: "/api/backend/:path*",
        destination: `${backendApi}/:path*`,
      },
    ];
  },
};

export default nextConfig;
