import type { SVGProps } from "react";
import type { IconoCategoria } from "@/content/categorias";

/**
 * Los pictogramas de las categorías.
 *
 * No son inventados: son los mismos ocho que están pintados en el cartel de la
 * tienda, en el mismo orden — camisetas, gorras, llaveros, pines, cerámica,
 * arte ñandutí, banderas y aromaterapia. El cartel es la fuente: si alguna vez
 * cambia, esto cambia con él.
 *
 * Trazo dorado sobre fondo oscuro, viewBox de 24 y grosor 1.4, igual que en el
 * cartel y en el mismo patrón que `components/icons.tsx`.
 */

const base: SVGProps<SVGSVGElement> = {
  viewBox: "0 0 24 24",
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 1.4,
  strokeLinecap: "round",
  strokeLinejoin: "round",
  "aria-hidden": true,
};

function Camisetas(props: SVGProps<SVGSVGElement>) {
  return (
    <svg {...base} {...props}>
      <path d="M8.9 3.7 5.1 5.5a1 1 0 0 0-.56.98l.32 3a.6.6 0 0 0 .6.54h1.68v7.78a1.1 1.1 0 0 0 1.1 1.1h7.52a1.1 1.1 0 0 0 1.1-1.1V10.02h1.68a.6.6 0 0 0 .6-.54l.32-3a1 1 0 0 0-.56-.98L15.1 3.7" />
      <path d="M8.9 3.7a3.1 3.1 0 0 0 6.2 0" />
    </svg>
  );
}

/** Gorra de perfil, con la visera hacia la izquierda, como en el cartel. */
function Gorras(props: SVGProps<SVGSVGElement>) {
  return (
    <svg {...base} {...props}>
      <path d="M19.1 15.1a6.7 6.7 0 0 0-13.4 0" />
      <path d="M5.7 15.1H3.3a1.5 1.5 0 0 0 0 3h15.3a1.5 1.5 0 0 0 1.5-1.5v-1.5z" />
      <path d="M12.4 8.5v6.6" />
    </svg>
  );
}

/** Argolla arriba y chapita abajo. */
function Llaveros(props: SVGProps<SVGSVGElement>) {
  return (
    <svg {...base} {...props}>
      <circle cx="9.1" cy="6.5" r="3.3" />
      <rect x="10" y="10.3" width="7.6" height="10.5" rx="3.8" />
      <circle cx="13.8" cy="13.3" r="0.9" />
    </svg>
  );
}

/** Pin redondo con la hojita al costado. */
function Pines(props: SVGProps<SVGSVGElement>) {
  return (
    <svg {...base} {...props}>
      <circle cx="10" cy="9.2" r="5.1" />
      <path d="M13.3 12.9c2.6 0 4.7 2.1 4.7 4.7-2.6 0-4.7-2.1-4.7-4.7z" />
    </svg>
  );
}

/** El cántaro con la banda decorativa en el medio. */
function Ceramica(props: SVGProps<SVGSVGElement>) {
  return (
    <svg {...base} {...props}>
      <path d="M9.6 3.8h4.8v1.9c0 .52.25 1.01.67 1.33A7.6 7.6 0 0 1 18 13.06v3.14a4.6 4.6 0 0 1-4.6 4.6h-2.8A4.6 4.6 0 0 1 6 16.2v-3.14a7.6 7.6 0 0 1 2.93-6.03c.42-.32.67-.81.67-1.33z" />
      <path d="M6.5 11.5h11M6.3 13.9h11.4" />
    </svg>
  );
}

/** El rombo tejido del ñandutí. */
function ArteNanduti(props: SVGProps<SVGSVGElement>) {
  return (
    <svg {...base} {...props}>
      <path d="M12 2.4 21.6 12 12 21.6 2.4 12z" />
      <path d="M12 6.6 17.4 12 12 17.4 6.6 12z" />
      <path d="M12 10.1 13.9 12 12 13.9 10.1 12z" />
      <path d="M12 2.4v4.2M12 17.4v4.2M2.4 12h4.2M17.4 12h4.2" />
    </svg>
  );
}

/** Bandera flameando con el escudo. */
function Banderas(props: SVGProps<SVGSVGElement>) {
  return (
    <svg {...base} {...props}>
      <path d="M5.2 3.1v17.8" />
      <path d="M5.2 4.9c3.5-1.5 7-1.5 10.5 0 1.25.53 2.55.64 3.9.33v7.4c-1.35.31-2.65.2-3.9-.33-3.5-1.5-7-1.5-10.5 0z" />
      <circle cx="12.3" cy="8.7" r="1.6" />
    </svg>
  );
}

/** Frasco con gotero y las hojitas al pie. */
function Aromaterapia(props: SVGProps<SVGSVGElement>) {
  return (
    <svg {...base} {...props}>
      <path d="M10.5 2.9h3v2.3h-3z" />
      <path d="M9.8 5.2h4.4v2.05l1.38 1.77c.46.59.72 1.32.72 2.07v7.51A2.4 2.4 0 0 1 13.9 21h-3.8a2.4 2.4 0 0 1-2.4-2.4v-7.51c0-.75.26-1.48.72-2.07L9.8 7.25z" />
      <path d="M16.3 18.1c2.1-.2 3.7-2 3.6-4.1-2.1.2-3.7 2-3.6 4.1z" />
    </svg>
  );
}

const iconos: Record<IconoCategoria, (p: SVGProps<SVGSVGElement>) => React.ReactElement> = {
  camisetas: Camisetas,
  gorras: Gorras,
  llaveros: Llaveros,
  pines: Pines,
  ceramica: Ceramica,
  nanduti: ArteNanduti,
  banderas: Banderas,
  aromaterapia: Aromaterapia,
};

export function IconoDeCategoria({
  icono,
  ...props
}: { icono: IconoCategoria } & SVGProps<SVGSVGElement>) {
  const Dibujo = iconos[icono];
  return <Dibujo {...props} />;
}
