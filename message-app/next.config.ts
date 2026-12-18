import path from "path";
import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Treat this folder as its own project, not part of the cat app at the repo root.
  turbopack: {
    root: path.resolve(__dirname),
  },
};

export default nextConfig;
