import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Fully static site: `next build` writes the deployable files to ./out (GitHub Pages).
  output: "export",
  trailingSlash: true,
  poweredByHeader: false,
  reactStrictMode: true,
  images: { unoptimized: true },
};

export default nextConfig;
