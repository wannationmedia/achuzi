import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Self-contained server bundle for Docker / local installs (see docs/RUN.md)
  output: "standalone",
  cacheComponents: true,
  partialPrefetching: true,
};

export default nextConfig;
