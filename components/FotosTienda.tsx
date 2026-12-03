import Image from "next/image";
import { fmt, getDiccionario, type Idioma } from "@/content/i18n";
import { site } from "@/content/site";

/**
 * Lo que abre la página: la fachada y el interior del local.
 *
 * Es lo primero del boceto que mandó la tienda, y tiene sentido — antes de
 * mostrar qué vende, mostrar que existe un local de verdad, con puerta y
 * dirección. Es también lo que Google pone al costado de una ficha.
 *
 * El interior es el video que mandó la tienda: en loop, mudo y sin controles.
 * Quien pidió menos movimiento en su sistema ve la foto fija en su lugar — el
 * video se esconde por CSS y abajo queda el póster.
 */
export function FotosTienda({ lang }: { lang: Idioma }) {
  const dic = getDiccionario(lang);
  const { fachada, interior, interiorVideo, interiorPoster } = site.fotosTienda;
  const valores = { tienda: site.name, ciudad: site.address.city };

  return (
    <div className="grid grid-cols-2 gap-3 sm:gap-4">
      <Marco titulo={dic.hero.nuestraPuerta} falta={dic.hero.faltaFachada}>
        {fachada ? (
          <Image
            src={fachada}
            alt={fmt(dic.hero.altFachada, valores)}
            fill
            sizes="(min-width: 640px) 46vw, 46vw"
            className="object-cover"
            priority
          />
        ) : null}
      </Marco>

      <Marco titulo={dic.hero.porDentro} falta={dic.hero.faltaInterior}>
        {interiorVideo ? (
          <>
            {interiorPoster ? (
              <Image
                src={interiorPoster}
                alt={fmt(dic.hero.altInterior, valores)}
                fill
                sizes="(min-width: 640px) 46vw, 46vw"
                className="object-cover"
              />
            ) : null}
            <video
              className="absolute inset-0 size-full object-cover motion-reduce:hidden"
              src={interiorVideo}
              poster={interiorPoster ?? undefined}
              autoPlay
              muted
              loop
              playsInline
              preload="metadata"
              aria-label={fmt(dic.hero.recorridoInterior, valores)}
            />
          </>
        ) : interior ? (
          <Image
            src={interior}
            alt={fmt(dic.hero.altInterior, valores)}
            fill
            sizes="(min-width: 640px) 46vw, 46vw"
            className="object-cover"
          />
        ) : null}
      </Marco>
    </div>
  );
}

function Marco({
  titulo,
  falta,
  children,
}: {
  titulo: string;
  falta: string;
  children: React.ReactNode;
}) {
  const vacio = children === null;

  return (
    <div className="relative overflow-hidden rounded-2xl border border-line bg-bg-soft">
      {/*
        Cuadrado, que es la proporción de la foto de la fachada. En un marco
        4/3 el `object-cover` le comía 135px arriba y 135 abajo, y arriba está
        justo el borde del cartel — o sea, lo único que no se puede cortar.
      */}
      <div className="relative aspect-square">
        {vacio ? (
          <Marcador texto={falta} />
        ) : (
          <>
            {children}
            <span className="absolute bottom-3 left-3 z-10 rounded-full bg-black/55 px-3 py-1.5 text-[0.6875rem] font-medium text-white backdrop-blur-sm">
              {titulo}
            </span>
          </>
        )}
      </div>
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
    </div>
  );
}
