import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* config options here */
  images: {
    remotePatterns: [
      {
        hostname: "localhost",
        protocol: "http",
      },
      {
        hostname: "cms.tourflowsystem.com",
        protocol: "https",
      },
    ],
  },
};

export default nextConfig;
