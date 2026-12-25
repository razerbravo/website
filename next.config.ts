import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  async redirects() {
    return [
      {
        source: "/scripts/gift-card-10",
        destination: "/gift-cards/gift-card-10",
        permanent: false,
      },
      {
        source: "/scripts/gift-card-100",
        destination: "/gift-cards/gift-card-100",
        permanent: false,
      },
      {
        source: "/scripts/gift-card-25",
        destination: "/gift-cards/gift-card-25",
        permanent: false,
      },
      {
        source: "/scripts/gift-card-50",
        destination: "/gift-cards/gift-card-50",
        permanent: false,
      },
    ];
  },
};

export default nextConfig;
