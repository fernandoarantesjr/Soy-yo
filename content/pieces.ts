/**
 * Las piezas de la vitrina.
 *
 * Para agregar o cambiar una pieza:
 *   1. Poner la foto en /public/img/  (vertical, mínimo 1000px de ancho)
 *   2. Agregar o editar un objeto en esta lista
 *
 * `destacado: true` sube la pieza al carrusel de arriba ("Lo más pedido").
 * Lo ideal son 5 o 6 piezas destacadas: con menos el carrusel queda vacío,
 * con más deja de ser una selección. Todas las piezas, destacadas o no,
 * aparecen siempre en el catálogo completo de abajo.
 *
 * `featured: true` hace que la pieza ocupe el doble de ancho en la grilla del
 * catálogo. Usar en una sola pieza, y solo con una foto grande (1600px de ancho
 * o más), porque se muestra apaisada y al doble de tamaño.
 */

export type Piece = {
  id: string;
  name: string;
  blurb: string;
  image: string;
  alt: string;
  badge?: string;
  destacado?: boolean;
  featured?: boolean;
};

export const pieces: Piece[] = [
  {
    id: "remeras",
    destacado: true,
    name: "Remeras paraguayas",
    blurb:
      "Diseños inspirados en nuestra cultura, estampados sobre algodón de primera calidad.",
    image: "/img/remeras.webp",
    alt: "Remeras paraguayas con diseños exclusivos, colgadas en la tienda Soy Yo",
    badge: "Lo más pedido",
  },
  {
    id: "infantiles",
    name: "Remeritas infantiles",
    blurb: "La fauna y las frases de nuestra tierra, para los más peques de la casa.",
    image: "/img/infantil.webp",
    alt: "Remeras infantiles con diseños de la fauna paraguaya",
  },
  {
    id: "llaveros",
    destacado: true,
    name: "Llaveros de cuero",
    blurb: "Artesanales, con los íconos de Encarnación grabados a fuego.",
    image: "/img/llaveros.webp",
    alt: "Llaveros artesanales de cuero con diseños de Encarnación",
  },
  {
    id: "chapas",
    destacado: true,
    name: "Chapas decorativas",
    blurb: "Encarnación y Paraguay en chapa, para decorar tu espacio o regalar.",
    image: "/img/chapas.webp",
    alt: "Chapas decorativas de Paraguay y Encarnación",
  },
  {
    id: "ecobags",
    destacado: true,
    name: "Ecobags",
    blurb: "El mapa y los árboles del Paraguay, para llevar a todos lados.",
    image: "/img/ecobags.webp",
    alt: "Ecobags de tela con diseños del mapa y los árboles del Paraguay",
  },
  {
    id: "madera",
    destacado: true,
    name: "Artesanía en madera",
    blurb: "El arpa y la guitarra paraguaya, talladas a mano pieza por pieza.",
    image: "/img/madera.webp",
    alt: "Artesanías de madera tallada: arpa y guitarra paraguaya",
  },
  {
    id: "gorras",
    name: "Gorras y kepis",
    blurb: "Paraguay bordado, para el sol de todos los días.",
    image: "/img/gorras.webp",
    alt: "Gorra blanca con Paraguay bordado",
  },
];
