import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Static export for GitHub Pages — `next build` writes plain HTML to ./out
  output: "export",
  images: {
    // GitHub Pages has no image optimization server
    unoptimized: true,
  },
};

export default nextConfig;
