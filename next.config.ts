import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  async redirects() {
    return [
      {
        source: "/gratis-gids",
        destination: "/free-guide",
        permanent: true,
      },
    ];
  },
};

export default nextConfig;
