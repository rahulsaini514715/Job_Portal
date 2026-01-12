import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  reactStrictMode: false,

  images: {
    remotePatterns: [
      { hostname: "res.cloudinary.com" },
      {hostname : "img.clerk.com"}
    ],
  },
};

export default nextConfig;
