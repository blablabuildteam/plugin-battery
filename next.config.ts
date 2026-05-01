import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  turbopack: {
    root: __dirname,
  },
  async redirects() {
    return [
      {
        source: "/:brand/:model/review",
        destination: "/:brand/:model",
        permanent: true,
      },
    ];
  },
};

export default nextConfig;
