"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { getDiccionario, IDIOMAS, type Idioma } from "@/content/i18n";

/**
 * El selector de idioma.
 *
 * Cambia **solo el primer segmento** de la dirección, así quien está mirando
 * `/pt/categoria/gorras` y toca DE cae en `/de/categoria/gorras` y no en la
 * portada. Perder la página en la que uno estaba es el error clásico de los
 * selectores de idioma, y es el que más molesta.
 *
 * Los slugs son los mismos en los cuatro idiomas, por eso alcanza con el
 * prefijo. Si algún día se traducen, acá hace falta un mapa.
 */
export function SelectorIdioma({
  lang,
  className = "",
}: {
  lang: Idioma;
  className?: string;
}) {
  const pathname = usePathname() ?? `/${lang}`;
  const resto = pathname.split("/").slice(2).filter(Boolean).join("/");
  const sufijo = resto ? `/${resto}` : "";

  return (
    <nav aria-label={getDiccionario(lang).nav.idioma} className={className}>
      <ul className="flex flex-wrap gap-1">
        {IDIOMAS.map((idioma) => {
          const actual = idioma === lang;
          return (
            <li key={idioma}>
              <Link
                href={`/${idioma}${sufijo}`}
                hrefLang={idioma}
                aria-current={actual ? "true" : undefined}
                title={getDiccionario(idioma).nombre}
                className={`block rounded-md px-2 py-1 text-[0.6875rem] font-medium tracking-[0.1em] uppercase transition-colors ${
                  actual
                    ? "bg-gold/15 text-gold"
                    : "text-fg/50 hover:bg-overlay hover:text-gold-bright"
                }`}
              >
                {getDiccionario(idioma).corto}
                <span className="sr-only"> — {getDiccionario(idioma).nombre}</span>
              </Link>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
