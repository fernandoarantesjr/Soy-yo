import { IDIOMAS, IDIOMA_POR_DEFECTO } from "@/content/i18n";
import { site } from "@/content/site";

/**
 * El mapa de `hreflang` de una ruta.
 *
 * `ruta` va **sin** el prefijo de idioma: `""` para la portada,
 * `"/categoria/gorras"` para una categoría.
 *
 * Es lo que le dice a Google que las cuatro páginas son la misma cosa en otro
 * idioma, en vez de cuatro páginas compitiendo entre sí. Sin esto, tener el
 * sitio en cuatro idiomas puede salir peor que tenerlo en uno.
 */
export function alternatesDeRuta(ruta: string): Record<string, string> {
  const languages: Record<string, string> = {};
  for (const idioma of IDIOMAS) {
    languages[idioma] = `${site.url}/${idioma}${ruta}`;
  }
  languages["x-default"] = `${site.url}/${IDIOMA_POR_DEFECTO}${ruta}`;
  return languages;
}
