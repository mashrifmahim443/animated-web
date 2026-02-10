import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  output: "export",
  basePath: "/animated-web",
  images: {
    unoptimized: true,
  },
};

export default nextConfig;
