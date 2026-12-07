import type { MetadataRoute } from "next";
import { site } from "@/content/site";

/**
 * Mientras no haya dominio configurado, el sitio se cierra a los buscadores.
 *
 * Es la red contra el accidente clásico de lanzamiento: el sitio sube a la URL
 * de Vercel antes de que el dominio esté apuntado, Google lo encuentra, y lo
 * indexa con un canonical que apunta a un dominio que todavía no existe (o,
 * peor, que es de otro). Después hay que pedirle a Google que se olvide, y eso
 * tarda semanas.
 *
 * Se abre solo: en cuanto `NEXT_PUBLIC_SITE_URL` esté seteada en Vercel y se
 * haga un redeploy, esto vuelve a permitir todo.
 */
export default function robots(): MetadataRoute.Robots {
  if (!site.publicado) {
    return { rules: { userAgent: "*", disallow: "/" } };
  }

  return {
    rules: { userAgent: "*", allow: "/" },
    sitemap: `${site.url}/sitemap.xml`,
  };
}
