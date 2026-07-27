import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  async redirects() {
    return [
      {
        source: "/farmerapp",
        destination: "/shivaar",
        permanent: true,
      },
      {
        source: "/farmerapp/privacy-policy",
        destination: "/shivaar/privacy-policy",
        permanent: true,
      },
      {
        source: "/farmerapp/delete-policy",
        destination: "/shivaar/delete-policy",
        permanent: true,
      },
    ];
  },
};

export default nextConfig;
