/**
 * Las categorías de la tienda.
 *
 * **Son las ocho del cartel de la tienda, en el mismo orden.** El cartel es la
 * fuente: ahí la tienda ya decidió qué vende y con qué dibujo se representa
 * cada cosa. Si el cartel cambia, esto cambia.
 *
 * Acá vive solo lo que no tiene idioma — el slug, el pictograma y las fotos.
 * Los nombres y descripciones están en `content/i18n/`, uno por idioma.
 *
 * El sitio NO es una tienda online. Muestra qué tipo de cosas vende Soy Yo;
 * la venta pasa por WhatsApp, Instagram y Facebook, que es donde el catálogo
 * se mantiene al día. Por eso acá no hay precio ni stock.
 */

/** Los ocho slugs del cartel. Son los mismos en los cuatro idiomas. */
export type CategoriaSlug =
  | "camisetas"
  | "gorras"
  | "llaveros"
  | "pines"
  | "ceramica"
  | "arte-nanduti"
  | "banderas"
  | "aromaterapia";

/** Los pictogramas del cartel. El dibujo está en `components/iconsCategorias.tsx`. */
export type IconoCategoria =
  | "camisetas"
  | "gorras"
  | "llaveros"
  | "pines"
  | "ceramica"
  | "nanduti"
  | "banderas"
  | "aromaterapia";

export type Categoria = {
  /** Va en la URL: /<idioma>/categoria/<slug>. No cambiarlo después de publicar. */
  slug: CategoriaSlug;
  /** Cuál de los pictogramas del cartel le toca. */
  icono: IconoCategoria;
  /**
   * Rutas públicas. La primera es la portada de la categoría.
   *
   * Puede estar vacío: la categoría igual tiene su página, con el pictograma
   * grande, la descripción y el botón de consultar. Vale mucho más que
   * esconderla — cada categoría es una dirección que Google puede encontrar.
   */
  fotos: string[];
  /** Apagarla la saca del menú, de los iconos, de las rutas y del sitemap. */
  activa: boolean;
};

/**
 * Las fotos van **con su fondo**, tal como salieron de la cámara.
 *
 * Hubo una versión con el fondo recortado, para resolver que la mesa de
 * madera del local aparecía detrás de las piezas. Se deshizo: recortadas, las
 * prendas y las gorras quedaban como un PNG flotando sobre el vacío, y una
 * prenda se entiende mejor colgada, con el local atrás. Los recortes están en
 * el historial de git si alguna vez se quiere volver.
 */
export const categorias: Categoria[] = [
  {
    slug: "camisetas",
    icono: "camisetas",
    // Las originales, no los recortes: estas dos son fotos tomadas adentro
    // del local — un perchero y dos maniquíes — y la prenda se entiende mejor
    // colgada y con la tienda atrás que flotando sobre un fondo vacío. Acá no
    // está el problema de la mesa de madera que la tienda señaló.
    fotos: ["/img/remeras.webp", "/img/infantil.webp"],
    activa: true,
  },
  {
    slug: "gorras",
    icono: "gorras",
    // Las originales, no los recortes: recortadas quedaban como un PNG
    // flotando. Las cuatro primeras de cada color son con alguien usándola;
    // el resto, sobre la mesa del local.
    fotos: [
      "/img/piezas/kepis/rojo-1.webp",
      "/img/piezas/kepis/rojo-2.webp",
      "/img/piezas/kepis/rojo-3.webp",
      "/img/piezas/kepis/rojo-4.webp",
      "/img/piezas/kepis/azul-1.webp",
      "/img/piezas/kepis/azul-2.webp",
      "/img/piezas/kepis/azul-3.webp",
      "/img/piezas/kepis/azul-4.webp",
      "/img/piezas/kepis/marino-1.webp",
      "/img/piezas/kepis/marino-2.webp",
      "/img/piezas/kepis/marino-3.webp",
      "/img/piezas/kepis/marino-4.webp",
      "/img/piezas/kepis/blanco-1.webp",
      "/img/piezas/kepis/blanco-2.webp",
      "/img/piezas/kepis/blanco-3.webp",
      "/img/piezas/kepis/blanco-4.webp",
    ],
    activa: true,
  },
  {
    slug: "llaveros",
    icono: "llaveros",
    fotos: ["/img/llaveros.webp"],
    activa: true,
  },
  {
    slug: "pines",
    icono: "pines",
    // De la carpeta "pins medios" del Drive de la tienda, sin recortar: cada
    // foto muestra el pin de frente y de atrás, sobre el mostrador.
    fotos: [
      "/img/piezas/pines/1.webp",
      "/img/piezas/pines/2.webp",
      "/img/piezas/pines/3.webp",
      "/img/piezas/pines/4.webp",
      "/img/piezas/pines/5.webp",
      "/img/piezas/pines/6.webp",
      "/img/piezas/pines/7.webp",
    ],
    activa: true,
  },
  { slug: "ceramica", icono: "ceramica", fotos: [], activa: true },
  { slug: "arte-nanduti", icono: "nanduti", fotos: [], activa: true },
  { slug: "banderas", icono: "banderas", fotos: [], activa: true },
  { slug: "aromaterapia", icono: "aromaterapia", fotos: [], activa: true },
];

/**
 * Fotos listas y recortadas que todavía no tienen dónde ir, en
 * `public/img/piezas/`: materas (6), ecobags (7), porta llaves de pared (6),
 * artesanía en madera (1) y chapas decorativas (1).
 *
 * Ninguna de esas cinco aparece en el cartel, y el cartel es lo que manda. Hay
 * que preguntarle a la tienda si entran en alguna de las ocho o si son otra
 * cosa — y mientras tanto no se inventa una categoría que el local no anuncia.
 */

/** Las que salen publicadas. Tener foto o no, no cambia nada acá. */
export function categoriasActivas(): Categoria[] {
  return categorias.filter((c) => c.activa);
}

/** Busca una categoría por su slug. Devuelve `undefined` si no existe o está apagada. */
export function categoriaPorSlug(slug: string): Categoria | undefined {
  return categoriasActivas().find((c) => c.slug === slug);
}
