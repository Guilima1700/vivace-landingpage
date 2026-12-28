import type { NextConfig } from "next";

const config: NextConfig = {
  devIndicators: false,
  poweredByHeader: false,
  images: {
    formats: ["image/webp"],
    qualities: [72, 82, 90],
  },
};

export default config;
