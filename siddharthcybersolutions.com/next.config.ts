import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  output: "export",
  basePath: "/siddharthcybersolutions",
  assetPrefix: "/siddharthcybersolutions",
  images: {
    unoptimized: true,
  },
  trailingSlash: true,
};

export default nextConfig;
