import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Generate a fully static site in ./out for GitHub Pages.
  output: "export",
  // GitHub Pages serves static files and cannot run the Next.js image optimizer.
  images: {
    unoptimized: true,
  },
};

export default nextConfig;
