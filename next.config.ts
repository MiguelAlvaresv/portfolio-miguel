import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Cache Components e partial prefetching ficam desligados até a Fase 09
  // definir invalidação de conteúdo publicado (Parte IV §3.5).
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
