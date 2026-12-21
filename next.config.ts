import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: { formats: ["image/avif", "image/webp"] },
  poweredByHeader: false,
  async redirects() {
    // Original single-page-app aliases, preserved as real redirects.
    return [
      { source: "/lab", destination: "/capabilities#experiences", permanent: true },
      { source: "/terms", destination: "/legal#terms", permanent: true },
      { source: "/privacy", destination: "/legal#privacy", permanent: true },
    ];
  },
};

export default nextConfig;
