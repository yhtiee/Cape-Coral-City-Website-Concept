import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Every page is a plain file, so the site can move between hosts unchanged.
  output: "export",
  trailingSlash: true,
  images: { unoptimized: true },
};

export default nextConfig;
