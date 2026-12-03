import type { MetadataRoute } from "next";
import { categoriasActivas } from "@/content/categorias";
import { site } from "@/content/site";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    { url: site.url, changeFrequency: "monthly", priority: 1 },
    // Cada categoría tiene su propia URL, así que cada una entra acá.
    ...categoriasActivas().map((c) => ({
      url: `${site.url}/categoria/${c.slug}`,
      changeFrequency: "monthly" as const,
      priority: 0.8,
    })),
  ];
}
