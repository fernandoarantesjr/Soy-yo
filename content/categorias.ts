/**
 * Las categorías de la tienda.
 *
 * **Son las ocho del cartel de la tienda, en el mismo orden y con los mismos
 * nombres.** El cartel es la fuente: ahí la tienda ya decidió cómo se llama
 * cada cosa y con qué dibujo se representa. Si el cartel cambia, esto cambia.
 *
 * De acá salen el menú lateral, la fila de iconos de la portada, las rutas
 * `/categoria/<slug>`, el sitemap y el `<title>` de cada página.
 *
 * El sitio NO es una tienda online. Muestra qué tipo de cosas vende Soy Yo;
 * la venta pasa por WhatsApp, Instagram y Facebook, que es donde el catálogo
 * se mantiene al día. Por eso acá no hay precio ni stock: lo que cambia todas
 * las semanas no vive en el sitio.
 */

/** Los pictogramas del cartel. El dibujo de cada uno está en `components/iconsCategorias.tsx`. */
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
  /** Va en la URL: /categoria/<slug>. No cambiarlo después de publicar. */
  slug: string;
  /** Nombre corto, el del menú. Es el del cartel. */
  nombre: string;
  /** Título de la página, el que lee Google. Conviene que incluya "Paraguay". */
  titulo: string;
  /** Descripción para Google y para el encabezado de la página. */
  descripcion: string;
  /** Una línea suelta, para el menú y la tarjeta. */
  blurb: string;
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
 * Las fotos salen de `public/img/recorte/`: son las mismas de `public/img/`,
 * con el fondo recortado y la pieza centrada sobre transparencia. Los
 * originales quedan en el repo por si alguna vez hace falta volver atrás.
 */
export const categorias: Categoria[] = [
  {
    slug: "camisetas",
    nombre: "Camisetas",
    titulo: "Camisetas y remeras paraguayas",
    descripcion:
      "Camisetas estampadas con la bandera y diseños de nuestra fauna, y remeritas para los más chicos.",
    blurb: "Estampadas, de todos los talles.",
    icono: "camisetas",
    fotos: ["/img/recorte/remeras.webp", "/img/recorte/infantil.webp"],
    activa: true,
  },
  {
    slug: "gorras",
    nombre: "Gorras",
    titulo: "Gorras y kepis del Paraguay",
    descripcion:
      "Gorras bordadas con la bandera y el nombre del Paraguay, en rojo, azul, azul marino y blanco.",
    blurb: "Bordadas, en cuatro colores.",
    icono: "gorras",
    fotos: [
      "/img/recorte/kepis/rojo-1.webp",
      "/img/recorte/kepis/rojo-2.webp",
      "/img/recorte/kepis/rojo-3.webp",
      "/img/recorte/kepis/rojo-4.webp",
      "/img/recorte/kepis/azul-1.webp",
      "/img/recorte/kepis/azul-2.webp",
      "/img/recorte/kepis/azul-3.webp",
      "/img/recorte/kepis/azul-4.webp",
      "/img/recorte/kepis/marino-1.webp",
      "/img/recorte/kepis/marino-2.webp",
      "/img/recorte/kepis/marino-3.webp",
      "/img/recorte/kepis/marino-4.webp",
      "/img/recorte/kepis/blanco-1.webp",
      "/img/recorte/kepis/blanco-2.webp",
      "/img/recorte/kepis/blanco-3.webp",
      "/img/recorte/kepis/blanco-4.webp",
    ],
    activa: true,
  },
  {
    slug: "llaveros",
    nombre: "Llaveros",
    titulo: "Llaveros de cuero del Paraguay",
    descripcion:
      "Llaveros de cuero grabados con Encarnación y el Paraguay. El recuerdo más fácil de llevar.",
    blurb: "De cuero, con grabado.",
    icono: "llaveros",
    fotos: ["/img/recorte/llaveros.webp"],
    activa: true,
  },
  {
    slug: "pines",
    nombre: "Pines",
    titulo: "Pines del Paraguay",
    descripcion:
      "Pines con la bandera y símbolos paraguayos, en varios tamaños. Para la mochila, el saco o la gorra.",
    blurb: "Chiquitos, para llevar puestos.",
    icono: "pines",
    fotos: [],
    activa: true,
  },
  {
    slug: "ceramica",
    nombre: "Cerámica",
    titulo: "Cerámica paraguaya y piezas para el tereré",
    descripcion:
      "Cántaros, guampas y piezas de cerámica paraguaya, para el tereré y para decorar la casa.",
    blurb: "Para el tereré y para la casa.",
    icono: "ceramica",
    fotos: [],
    activa: true,
  },
  {
    slug: "arte-nanduti",
    nombre: "Arte ñandutí",
    titulo: "Arte ñandutí, el encaje paraguayo",
    descripcion:
      "Piezas en ñandutí, el encaje tejido a mano que es el arte más reconocible del Paraguay.",
    blurb: "Tejido a mano, hilo por hilo.",
    icono: "nanduti",
    fotos: [],
    activa: true,
  },
  {
    slug: "banderas",
    nombre: "Banderas",
    titulo: "Banderas y banderines del Paraguay",
    descripcion:
      "Banderas y banderines paraguayos, para la casa, el auto y la cancha.",
    blurb: "Para la casa y la cancha.",
    icono: "banderas",
    fotos: [],
    activa: true,
  },
  {
    slug: "aromaterapia",
    nombre: "Aromaterapia",
    titulo: "Aromaterapia paraguaya",
    descripcion:
      "Aceites, sahumerios y aromas paraguayos para perfumar la casa.",
    blurb: "Aromas para la casa.",
    icono: "aromaterapia",
    fotos: [],
    activa: true,
  },
];

/**
 * Fotos listas y recortadas que todavía no tienen dónde ir, en
 * `public/img/recorte/`: materas (6), ecobags (7), porta llaves de pared (6),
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
