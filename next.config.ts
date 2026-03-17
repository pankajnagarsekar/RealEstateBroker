import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  output: 'export',
  basePath: '/RealEstateBroker',
  images: {
    unoptimized: true,
  },
  distDir: 'docs',
};

export default nextConfig;
