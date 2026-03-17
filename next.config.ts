import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  output: 'export',
  // Remove basePath for GitHub Pages when repo name matches
  // basePath: '/RealEstateBroker',
  images: {
    unoptimized: true,
  },
  distDir: 'docs',
};

export default nextConfig;