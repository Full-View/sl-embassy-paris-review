import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Static HTML export to ./out, same hosting model as the original single-file site.
  output: "export",
  images: { unoptimized: true },
};

export default nextConfig;
