import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* config options here */
  cacheComponents: true,
  partialPrefetching: true,
  // The CV used to be a single English PDF at this path; keep old links working.
  async redirects() {
    return [
      {
        source: "/cv/CV_Maria_Mesa_Rojas.pdf",
        destination: "/cv/CV_Maria_Mesa_Rojas_EN.pdf",
        permanent: true,
      },
    ];
  },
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
