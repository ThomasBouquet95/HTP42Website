import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  reactStrictMode: true,
  // 92 is for the rendered art, whose smooth gradients band at 75.
  images: { qualities: [75, 92] },
};

export default nextConfig;
