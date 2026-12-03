import type { MetadataRoute } from "next";
import { categoriasActivas } from "@/content/categorias";
import { IDIOMAS } from "@/content/i18n";
import { site } from "@/content/site";
import { alternatesDeRuta } from "@/lib/hreflang";

/**
 * Cuatro idiomas por nueve páginas: 36 direcciones.
 *
 * Cada entrada lleva sus `alternates`, que es lo que le dice a Google que las
 * cuatro versiones son la misma página en otro idioma y no cuatro páginas
 * compitiendo entre sí.
 */
export default function sitemap(): MetadataRoute.Sitemap {
  const rutas = ["", ...categoriasActivas().map((c) => `/categoria/${c.slug}`)];

  return IDIOMAS.flatMap((lang) =>
    rutas.map((ruta) => ({
      url: `${site.url}/${lang}${ruta}`,
      changeFrequency: "monthly" as const,
      priority: ruta === "" ? 1 : 0.8,
      alternates: { languages: alternatesDeRuta(ruta) },
    })),
  );
}
