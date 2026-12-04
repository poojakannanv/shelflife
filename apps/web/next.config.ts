import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // The shared package ships TypeScript source, so Next.js compiles it.
  transpilePackages: ["@shelflife/shared"],
};

export default nextConfig;
