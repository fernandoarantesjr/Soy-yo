/**
 * Las categorías de la tienda.
 *
 * Esta es la única fuente de verdad: de acá salen el menú, las rutas
 * `/categoria/<slug>`, el sitemap y el `<title>` de cada página.
 *
 * El sitio NO es una tienda online. Muestra qué tipo de cosas vende Soy Yo;
 * la venta pasa por WhatsApp, Instagram y Facebook, que es donde el catálogo
 * se mantiene al día. Por eso acá no hay precio ni stock: lo que cambia todas
 * las semanas no vive en el sitio.
 */

export type Categoria = {
  /** Va en la URL: /categoria/<slug>. No cambiarlo después de publicar. */
  slug: string;
  /** Nombre corto, el del menú y el de la tarjeta. */
  nombre: string;
  /** Título de la página, el que lee Google. Conviene que incluya "Paraguay". */
  titulo: string;
  /** Descripción para Google y para el encabezado de la página. */
  descripcion: string;
  /** Una línea suelta para la tarjeta del menú. */
  blurb: string;
  /** Rutas públicas. La primera es la portada de la categoría. */
  fotos: string[];
  /**
   * Las categorías sin foto quedan declaradas pero apagadas: no generan ruta,
   * no entran al menú ni al sitemap. Alcanza con cargar `fotos` y poner `true`.
   */
  activa: boolean;
};

/**
 * Las fotos salen de `public/img/recorte/`: son las mismas de `public/img/`,
 * con el fondo recortado y la pieza centrada sobre transparencia. Los
 * originales quedan en el repo por si alguna vez hace falta volver atrás.
 */
export const categorias: Categoria[] = [
  {
    slug: "gorras",
    nombre: "Gorras",
    titulo: "Gorras y kepis del Paraguay",
    descripcion:
      "Gorras bordadas con la bandera y el nombre del Paraguay, en rojo, azul, azul marino y blanco.",
    blurb: "Bordadas, en cuatro colores.",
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
    slug: "remeras",
    nombre: "Remeras",
    titulo: "Remeras paraguayas, para grandes y chicos",
    descripcion:
      "Remeras estampadas con la bandera y diseños de nuestra fauna, y remeritas para los más chicos.",
    blurb: "Estampadas, de todos los talles.",
    fotos: ["/img/recorte/remeras.webp", "/img/recorte/infantil.webp"],
    activa: true,
  },
  {
    slug: "artesania",
    nombre: "Artesanía",
    titulo: "Artesanía paraguaya en madera",
    descripcion:
      "Arpas y guitarras talladas en madera y chapas decorativas de Encarnación, hechas por artesanos de acá.",
    blurb: "Tallada y pintada a mano.",
    fotos: ["/img/recorte/madera.webp", "/img/recorte/chapas.webp"],
    activa: true,
  },
  {
    slug: "llaveros",
    nombre: "Llaveros",
    titulo: "Llaveros de cuero del Paraguay",
    descripcion:
      "Llaveros de cuero grabados con Encarnación y el Paraguay. El recuerdo más fácil de llevar.",
    blurb: "De cuero, con grabado.",
    fotos: ["/img/recorte/llaveros.webp"],
    activa: true,
  },

  /**
   * Las que faltan. El texto ya está escrito: cuando lleguen las fotos,
   * se cargan en `fotos` y se pone `activa: true`. Nada más que tocar.
   */
  {
    slug: "banderas",
    nombre: "Banderas",
    titulo: "Banderas y banderines del Paraguay",
    descripcion: "Banderas y banderines paraguayos, para la casa, el auto y la cancha.",
    blurb: "Para la casa y la cancha.",
    fotos: [],
    activa: false,
  },
  {
    slug: "ceramica",
    nombre: "Cerámica",
    titulo: "Cerámica y guampas paraguayas",
    descripcion: "Guampas, cuias y piezas de cerámica para el tereré y el mate.",
    blurb: "Para el tereré de todos los días.",
    fotos: [],
    activa: false,
  },
  {
    slug: "regalos",
    nombre: "Regalos",
    titulo: "Regalos y recuerdos del Paraguay",
    descripcion: "Recuerdos para llevar de Encarnación, para regalar o para quedarse.",
    blurb: "Para llevar un pedacito.",
    fotos: [],
    activa: false,
  },
  {
    slug: "aromaterapia",
    nombre: "Aromaterapia",
    titulo: "Aromaterapia y aromas de la tienda",
    descripcion: "Sahumerios, aceites y aromas para la casa.",
    blurb: "Para perfumar la casa.",
    fotos: [],
    activa: false,
  },
];

/**
 * Esperando respuesta de la tienda: hay fotos listas y recortadas de materas
 * (6), ecobags (7) y porta llaves de pared (6), en `public/img/recorte/`, pero
 * ninguna de esas tres aparece en el menú que pidió la tienda. Cuando se
 * decida dónde van, se agregan acá como categoría propia o adentro de otra.
 */

/** Las que tienen foto y salen publicadas. */
export function categoriasActivas(): Categoria[] {
  return categorias.filter((c) => c.activa && c.fotos.length > 0);
}

/** Busca una categoría por su slug. Devuelve `undefined` si no existe o está apagada. */
export function categoriaPorSlug(slug: string): Categoria | undefined {
  return categoriasActivas().find((c) => c.slug === slug);
}
