import Image from "next/image";
import { site } from "@/content/site";

/**
 * Las dos fotos que abren la página: la fachada y el interior de la tienda.
 *
 * Es lo primero del boceto que mandó la tienda, y tiene sentido: antes de
 * mostrar qué vende, mostrar que existe un local de verdad, con puerta y
 * dirección. Es también lo que Google muestra al costado de una ficha.
 *
 * Mientras falte una de las dos, en su lugar va un marcador declarado — no un
 * hueco gris: así se ve qué falta sin que parezca que el sitio está roto.
 */
export function FotosTienda() {
  const marcos = [
    { foto: site.fotosTienda.fachada, titulo: "Nuestra puerta", falta: "Foto de la fachada" },
    { foto: site.fotosTienda.interior, titulo: "Por dentro", falta: "Foto del interior" },
  ];

  return (
    <div className="grid grid-cols-2 gap-3 sm:gap-4">
      {marcos.map(({ foto, titulo, falta }) => (
        <div
          key={titulo}
          className="relative overflow-hidden rounded-2xl border border-line bg-bg-soft"
        >
          <div className="relative aspect-4/3 sm:aspect-16/10">
            {foto ? (
              <>
                <Image
                  src={foto}
                  alt={`${site.name} — ${titulo.toLowerCase()}`}
                  fill
                  sizes="(min-width: 640px) 46vw, 92vw"
                  className="object-cover"
                  priority
                />
                <span className="absolute bottom-3 left-3 rounded-full bg-black/55 px-3 py-1.5 text-[0.6875rem] font-medium text-white backdrop-blur-sm">
                  {titulo}
                </span>
              </>
            ) : (
              <Marcador texto={falta} />
            )}
          </div>
        </div>
      ))}
    </div>
  );
}

function Marcador({ texto }: { texto: string }) {
  return (
    <div className="absolute inset-2 flex flex-col items-center justify-center gap-2 rounded-xl border border-dashed border-gold/45 text-center">
      <svg
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
        className="size-7 text-gold/70"
        aria-hidden="true"
      >
        <path d="M3 8.5A1.5 1.5 0 0 1 4.5 7h2.3a1 1 0 0 0 .83-.45l.74-1.1A1 1 0 0 1 9.2 5h5.6a1 1 0 0 1 .83.45l.74 1.1a1 1 0 0 0 .83.45h2.3A1.5 1.5 0 0 1 21 8.5v9a1.5 1.5 0 0 1-1.5 1.5h-15A1.5 1.5 0 0 1 3 17.5z" />
        <circle cx="12" cy="12.5" r="3.4" />
      </svg>
      <span className="eyebrow px-3 text-gold/80">{texto}</span>
      <span className="hidden px-6 text-xs leading-relaxed font-light text-fg/55 sm:block">
        Nos falta esta foto para completar el encabezado
      </span>
    </div>
  );
}
