/**
 * As peças da vitrine.
 *
 * Para acrescentar ou trocar uma peça:
 *   1. Pôr as fotos em /public/img/piezas/<id>/ (vertical, mínimo 1000px de largura)
 *   2. Acrescentar ou editar um objeto nesta lista
 *
 * `destacado: true` sobe a peça para o carrossel de cima ("Lo más pedido").
 * O ideal são 5 ou 6 destacadas: com menos o carrossel fica vazio, com mais
 * deixa de ser seleção. Todas aparecem sempre no catálogo completo de baixo.
 *
 * `featured: true` faz a peça ocupar o dobro de largura na grade do catálogo.
 * Usar numa peça só, e só com foto grande (1600px ou mais), porque ela é
 * mostrada deitada e no dobro do tamanho.
 */

/** Uma cor, modelo ou estampa da mesma peça. */
export type Variante = {
  id: string;
  /** Como aparece no seletor e na mensagem do WhatsApp. */
  nombre: string;
  /**
   * Cor do pontinho ao lado do nome. Opcional: quando duas variantes têm a
   * mesma cor de tecido (as ecobags, por exemplo) o pontinho só confunde,
   * e aí o seletor mostra só o nome.
   */
  swatch?: string;
  /** A primeira é a capa da variante. */
  fotos: string[];
};

export type Piece = {
  id: string;
  name: string;
  blurb: string;
  /** Capa do card na grade e no carrossel. */
  image: string;
  alt: string;
  badge?: string;
  destacado?: boolean;
  featured?: boolean;
  /**
   * Preço em guaraníes. Hoje NÃO aparece na tela: ver `mostrarPrecios` em
   * content/site.ts e o aviso que está lá.
   */
  precio?: number;
  /** Rótulo do seletor: "Color", "Modelo", "Diseño"… */
  variantLabel?: string;
  variantes?: Variante[];
  /** Galeria de quem não tem variantes. Se faltar, usa só `image`. */
  fotos?: string[];
};

export const pieces: Piece[] = [
  {
    id: "kepis",
    name: "Kepis Paraguay",
    blurb: "Bordado al frente y la bandera al costado. Cuatro colores, talle único.",
    image: "/img/piezas/kepis/rojo-1.webp",
    alt: "Kepi rojo con Paraguay bordado al frente",
    badge: "Lo más pedido",
    destacado: true,
    precio: 105000,
    variantLabel: "Color",
    variantes: [
      {
        id: "rojo",
        nombre: "Rojo",
        swatch: "#B83227",
        fotos: [
          "/img/piezas/kepis/rojo-1.webp",
          "/img/piezas/kepis/rojo-2.webp",
          "/img/piezas/kepis/rojo-3.webp",
          "/img/piezas/kepis/rojo-4.webp",
        ],
      },
      {
        id: "azul",
        nombre: "Azul",
        swatch: "#1F46C4",
        fotos: [
          "/img/piezas/kepis/azul-1.webp",
          "/img/piezas/kepis/azul-2.webp",
          "/img/piezas/kepis/azul-3.webp",
          "/img/piezas/kepis/azul-4.webp",
        ],
      },
      {
        id: "marino",
        nombre: "Azul marino",
        swatch: "#1B2440",
        fotos: [
          "/img/piezas/kepis/marino-1.webp",
          "/img/piezas/kepis/marino-2.webp",
          "/img/piezas/kepis/marino-3.webp",
          "/img/piezas/kepis/marino-4.webp",
        ],
      },
      {
        id: "blanco",
        nombre: "Blanco",
        swatch: "#F1EEE7",
        fotos: [
          "/img/piezas/kepis/blanco-1.webp",
          "/img/piezas/kepis/blanco-2.webp",
          "/img/piezas/kepis/blanco-3.webp",
          "/img/piezas/kepis/blanco-4.webp",
        ],
      },
    ],
  },
  {
    id: "materas",
    name: "Materas",
    blurb:
      "El equipo completo del tereré: termo, guampa y bolso de cuero, a juego.",
    image: "/img/piezas/materas/azul-1.webp",
    alt: "Matera azul con termo y guampa, estampada con el mapa del Paraguay",
    destacado: true,
    precio: 275600,
    variantLabel: "Color",
    variantes: [
      {
        id: "azul",
        nombre: "Azul",
        swatch: "#2B3A5B",
        fotos: ["/img/piezas/materas/azul-1.webp", "/img/piezas/materas/azul-2.webp"],
      },
      {
        id: "negro",
        nombre: "Negro",
        swatch: "#1C1C1C",
        fotos: ["/img/piezas/materas/negro-1.webp", "/img/piezas/materas/negro-2.webp"],
      },
      {
        id: "terracota",
        nombre: "Terracota",
        swatch: "#B5705A",
        fotos: [
          "/img/piezas/materas/terracota-1.webp",
          "/img/piezas/materas/terracota-2.webp",
        ],
      },
    ],
  },
  {
    id: "ecobags",
    name: "Ecobags",
    blurb: "Tela resistente, estampadas acá con la flora y la fauna del Paraguay.",
    image: "/img/piezas/ecobags/arboles-1.webp",
    alt: "Ecobag verde estampada con los árboles del Paraguay",
    destacado: true,
    precio: 95000,
    variantLabel: "Modelo",
    variantes: [
      {
        id: "arboles",
        nombre: "Árboles · Verde",
        fotos: [
          "/img/piezas/ecobags/arboles-1.webp",
          "/img/piezas/ecobags/arboles-2.webp",
          "/img/piezas/ecobags/arboles-3.webp",
        ],
      },
      {
        id: "jurumi-verde",
        nombre: "Jurumi · Verde",
        fotos: [
          "/img/piezas/ecobags/jurumi-verde-1.webp",
          "/img/piezas/ecobags/jurumi-verde-2.webp",
        ],
      },
      {
        id: "jurumi-crudo",
        nombre: "Jurumi · Crudo",
        fotos: [
          "/img/piezas/ecobags/jurumi-crudo-1.webp",
          "/img/piezas/ecobags/jurumi-crudo-2.webp",
        ],
      },
    ],
  },
  {
    id: "portallaves",
    name: "Porta llaves de pared",
    blurb: "Madera con azulejo pintado a mano. Cada uno sale distinto del otro.",
    image: "/img/piezas/portallaves/1.webp",
    alt: "Porta llaves de pared en madera con azulejo pintado de tucán y flores",
    destacado: true,
    precio: 50000,
    fotos: [
      "/img/piezas/portallaves/1.webp",
      "/img/piezas/portallaves/2.webp",
      "/img/piezas/portallaves/3.webp",
      "/img/piezas/portallaves/4.webp",
      "/img/piezas/portallaves/5.webp",
      "/img/piezas/portallaves/6.webp",
    ],
  },
  {
    id: "remeras",
    name: "Remeras paraguayas",
    blurb:
      "Diseños inspirados en nuestra cultura, estampados sobre algodón de primera calidad.",
    image: "/img/remeras.webp",
    alt: "Remeras paraguayas con diseños exclusivos, colgadas en la tienda Soy Yo",
    destacado: true,
    precio: 152000,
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
    name: "Llaveros de cuero",
    blurb: "Artesanales, con los íconos de Encarnación grabados a fuego.",
    image: "/img/llaveros.webp",
    alt: "Llaveros artesanales de cuero con diseños de Encarnación",
  },
  {
    id: "chapas",
    name: "Chapas decorativas",
    blurb: "Encarnación y Paraguay en chapa, para decorar tu espacio o regalar.",
    image: "/img/chapas.webp",
    alt: "Chapas decorativas de Paraguay y Encarnación",
    precio: 112500,
  },
  {
    id: "madera",
    name: "Artesanía en madera",
    blurb: "El arpa y la guitarra paraguaya, talladas a mano pieza por pieza.",
    image: "/img/madera.webp",
    alt: "Artesanías de madera tallada: arpa y guitarra paraguaya",
    precio: 85600,
  },
];

/** Todas as fotos de uma peça, na ordem em que a galeria deve mostrar. */
export function fotosDe(piece: Piece, varianteId?: string): string[] {
  if (piece.variantes?.length) {
    const v =
      piece.variantes.find((x) => x.id === varianteId) ?? piece.variantes[0];
    return v.fotos;
  }
  return piece.fotos?.length ? piece.fotos : [piece.image];
}

/** Quantas fotos a peça tem no total, somando todas as variantes. */
export function cantidadFotos(pieza: Piece): number {
  if (pieza.variantes?.length) {
    return pieza.variantes.reduce((n, v) => n + v.fotos.length, 0);
  }
  return pieza.fotos?.length ?? 1;
}

/**
 * Preço como a loja escreve: "Gs. 105.000".
 * Sem preço devolve "Consultar" — é o caso das peças que ainda não vieram na
 * lista do Drive, e é melhor que um buraco no meio da grade.
 */
export function precioFormateado(pieza: Piece): string {
  if (!pieza.precio) return "Consultar";
  return `Gs. ${pieza.precio.toLocaleString("es-PY")}`;
}
