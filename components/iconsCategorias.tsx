import type { SVGProps } from "react";
import type { IconoCategoria } from "@/content/categorias";

/**
 * Los pictogramas de las categorías — la fila que la tienda dibujó en el medio
 * del boceto.
 *
 * Son de trazo, no rellenos, en el mismo patrón que `components/icons.tsx`:
 * viewBox de 24, `stroke="currentColor"` y grosor 1.6, así heredan el color del
 * contexto y sirven igual en 20px o en 80px.
 */

const base: SVGProps<SVGSVGElement> = {
  viewBox: "0 0 24 24",
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 1.6,
  strokeLinecap: "round",
  strokeLinejoin: "round",
  "aria-hidden": true,
};

function Camiseta(props: SVGProps<SVGSVGElement>) {
  return (
    <svg {...base} {...props}>
      <path d="M8.8 3.6 4.9 5.4a1 1 0 0 0-.57.99l.33 3.07a.6.6 0 0 0 .6.54H7v7.9a1.1 1.1 0 0 0 1.1 1.1h7.8a1.1 1.1 0 0 0 1.1-1.1V10h1.74a.6.6 0 0 0 .6-.54l.33-3.07a1 1 0 0 0-.57-.99L15.2 3.6" />
      <path d="M8.8 3.6a3.2 3.2 0 0 0 6.4 0" />
    </svg>
  );
}

function Llavero(props: SVGProps<SVGSVGElement>) {
  return (
    <svg {...base} {...props}>
      <circle cx="8.6" cy="8.6" r="4.1" />
      <path d="M11.5 11.5 19.8 19.8M16.9 16.9l-1.9 1.9M19.8 19.8l1.4-1.4" />
    </svg>
  );
}

function Gorra(props: SVGProps<SVGSVGElement>) {
  return (
    <svg {...base} {...props}>
      <path d="M4.6 14.4a7.4 7.4 0 0 1 14.8 0" />
      <path d="M4.6 14.4h15.3a1.6 1.6 0 0 1 0 3.2H5.6a1 1 0 0 1-1-1z" />
      <path d="M12 7v7.4" />
    </svg>
  );
}

function Bandera(props: SVGProps<SVGSVGElement>) {
  return (
    <svg {...base} {...props}>
      <path d="M5.2 3.2v17.6" />
      <path d="M5.2 4.6h12.4l-2.1 3.5 2.1 3.5H5.2" />
    </svg>
  );
}

/** Mate con bombilla — lo más cerca de una guampa en trazo simple. */
function Ceramica(props: SVGProps<SVGSVGElement>) {
  return (
    <svg {...base} {...props}>
      <path d="M7.6 9.4h8.8l-1 8.3a2.2 2.2 0 0 1-2.2 1.9h-2.4a2.2 2.2 0 0 1-2.2-1.9z" />
      <path d="M6.5 9.4h11" />
      <path d="m14.4 9.4 3.3-5.6" />
    </svg>
  );
}

/** La trama radial del ñandutí, que es la artesanía más reconocible del país. */
function Artesania(props: SVGProps<SVGSVGElement>) {
  return (
    <svg {...base} {...props}>
      <circle cx="12" cy="12" r="8.2" />
      <circle cx="12" cy="12" r="3.3" />
      <path d="M12 3.8v4.9M12 15.3v4.9M3.8 12h4.9M15.3 12h4.9" />
      <path d="m6.2 6.2 2.5 2.5M15.3 15.3l2.5 2.5M17.8 6.2l-2.5 2.5M8.7 15.3l-2.5 2.5" />
    </svg>
  );
}

function Regalo(props: SVGProps<SVGSVGElement>) {
  return (
    <svg {...base} {...props}>
      <path d="M4.2 9.6h15.6v9.8a1.4 1.4 0 0 1-1.4 1.4H5.6a1.4 1.4 0 0 1-1.4-1.4z" />
      <path d="M3.2 6.6h17.6v3H3.2zM12 6.6v14.2" />
      <path d="M12 6.6C10.8 4.4 9.6 3.2 8.4 3.5a1.7 1.7 0 0 0-.2 3.1M12 6.6c1.2-2.2 2.4-3.4 3.6-3.1a1.7 1.7 0 0 1 .2 3.1" />
    </svg>
  );
}

function Aroma(props: SVGProps<SVGSVGElement>) {
  return (
    <svg {...base} {...props}>
      <path d="M10.3 7.1V4.4h3.4v2.7l2.4 3.3a3 3 0 0 1 .57 1.76V19a1.9 1.9 0 0 1-1.9 1.9H9.23A1.9 1.9 0 0 1 7.33 19v-6.84a3 3 0 0 1 .57-1.76z" />
      <path d="M7.5 14.4h9" />
      <path d="M9.3 2.6c.7.5.7 1.1 0 1.6M14.7 2.6c.7.5.7 1.1 0 1.6" />
    </svg>
  );
}

const iconos: Record<IconoCategoria, (p: SVGProps<SVGSVGElement>) => React.ReactElement> = {
  camiseta: Camiseta,
  llavero: Llavero,
  gorra: Gorra,
  bandera: Bandera,
  ceramica: Ceramica,
  artesania: Artesania,
  regalo: Regalo,
  aroma: Aroma,
};

export function IconoDeCategoria({
  icono,
  ...props
}: { icono: IconoCategoria } & SVGProps<SVGSVGElement>) {
  const Dibujo = iconos[icono];
  return <Dibujo {...props} />;
}
