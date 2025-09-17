import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    unoptimized: true, // Para desenvolvimento, permite imagens locais
  },
};

export default nextConfig;
