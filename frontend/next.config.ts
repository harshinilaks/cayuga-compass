import type { NextConfig } from "next";

const isPagesBuild = Boolean(process.env.PAGES_BASE_PATH);

const nextConfig: NextConfig = {
  /* config options here */
  ...(isPagesBuild
    ? {
        output: "export" as const,
        trailingSlash: true,
        basePath: process.env.PAGES_BASE_PATH,
        images: { unoptimized: true },
      }
    : {}),
  cacheComponents: !isPagesBuild,
  partialPrefetching: !isPagesBuild,
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default nextConfig;
