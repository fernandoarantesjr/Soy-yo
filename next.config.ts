import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* config options here */
  cacheComponents: true,
  partialPrefetching: true,

  /**
   * El dominio pelado va al español, que es el idioma de la tienda.
   *
   * `permanent: false` a propósito: un 308 queda grabado en el navegador de
   * quien lo visitó y amarraría la raíz para siempre. Para Google da igual —
   * los `hreflang` y el canonical son los que mandan.
   */
  async redirects() {
    return [{ source: "/", destination: "/es", permanent: false }];
  },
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
