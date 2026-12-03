"use client";

import Image from "next/image";
import { useCallback, useEffect, useState } from "react";
import { fmt, getDiccionario, type Idioma } from "@/content/i18n";
import { ArrowIcon } from "./icons";

/**
 * Galería de una categoría.
 *
 * Es el mismo mecanismo que antes vivía adentro del diálogo de pieza
 * (flechas, contador, miniaturas y teclado), pero ahora en una página con URL
 * propia — que es lo único que Google puede leer.
 *
 * Las fotos son recortes sobre fondo transparente, así que van con
 * `object-contain` y no `object-cover`: recortar una pieza ya recortada le
 * cortaría el asa o la visera.
 */
export function Galeria({
  fotos,
  nombre,
  lang,
}: {
  fotos: string[];
  nombre: string;
  lang: Idioma;
}) {
  const dic = getDiccionario(lang);
  const [foto, setFoto] = useState(0);
  const total = fotos.length;

  const mover = useCallback(
    (paso: number) => setFoto((f) => (f + paso + total) % total),
    [total],
  );

  useEffect(() => {
    if (total < 2) return;
    const aoTeclar = (e: KeyboardEvent) => {
      if (e.key === "ArrowRight") mover(1);
      if (e.key === "ArrowLeft") mover(-1);
    };
    window.addEventListener("keydown", aoTeclar);
    return () => window.removeEventListener("keydown", aoTeclar);
  }, [mover, total]);

  return (
    <div>
      <div className="relative overflow-hidden rounded-2xl border border-line bg-bg-soft">
        <div className="relative aspect-square sm:aspect-4/3">
          <Image
            key={fotos[foto]}
            src={fotos[foto]}
            alt={fmt(dic.galeria.altFoto, {
              categoria: nombre,
              n: foto + 1,
              total,
            })}
            fill
            sizes="(min-width: 1024px) 620px, 94vw"
            className="object-contain p-6 drop-shadow-[0_16px_26px_rgba(0,0,0,0.3)] sm:p-10"
            priority
          />
          {total > 1 ? (
            <>
              <Flecha
                lado="izq"
                etiqueta={dic.galeria.fotoAnterior}
                onClick={() => mover(-1)}
              />
              <Flecha
                lado="der"
                etiqueta={dic.galeria.fotoSiguiente}
                onClick={() => mover(1)}
              />
              <span className="absolute right-3 bottom-3 rounded-full bg-black/55 px-2.5 py-1 text-[0.6875rem] font-medium text-white tabular-nums">
                {foto + 1}/{total}
              </span>
            </>
          ) : null}
        </div>
      </div>

      {total > 1 ? (
        <div className="no-scrollbar mt-3 flex gap-2 overflow-x-auto pb-1">
          {fotos.map((f, i) => (
            <button
              key={f}
              type="button"
              onClick={() => setFoto(i)}
              aria-label={fmt(dic.galeria.foto, { n: i + 1 })}
              aria-current={i === foto}
              className={`relative size-16 shrink-0 overflow-hidden rounded-lg border bg-bg-soft transition-colors sm:size-[4.5rem] ${
                i === foto ? "border-gold" : "border-line hover:border-gold/50"
              }`}
            >
              <Image src={f} alt="" fill sizes="72px" className="object-contain p-1.5" />
            </button>
          ))}
        </div>
      ) : null}
    </div>
  );
}

function Flecha({
  lado,
  etiqueta,
  onClick,
}: {
  lado: "izq" | "der";
  etiqueta: string;
  onClick: () => void;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-label={etiqueta}
      className={`absolute top-1/2 z-10 flex size-9 -translate-y-1/2 items-center justify-center
                  rounded-full bg-black/45 text-white backdrop-blur-sm transition-colors
                  hover:bg-black/70 ${lado === "izq" ? "left-3" : "right-3"}`}
    >
      <ArrowIcon className={`size-4 ${lado === "izq" ? "rotate-180" : ""}`} />
    </button>
  );
}
