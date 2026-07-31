import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  async rewrites() {
    return [
      {
        source: "/logo-empresa-:id.png",
        destination: "/logo-empresa-:id.svg",
      },
    ];
  },
};

export default nextConfig;
