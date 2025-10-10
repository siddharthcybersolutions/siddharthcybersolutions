import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  output: 'export',
  basePath: '/siddharthcybersolutions',
  images: {
    unoptimized: true,
  },
};

export default nextConfig;
