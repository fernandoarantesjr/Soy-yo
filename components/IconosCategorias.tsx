import Link from "next/link";
import { categoriasActivas } from "@/content/categorias";
import { getDiccionario, type Idioma } from "@/content/i18n";
import { IconoDeCategoria } from "./iconsCategorias";

/**
 * La fila de pictogramas — la misma del cartel de la tienda.
 *
 * Son iconos y no fotos, como en el local: trazo dorado, separados por filetes
 * finos, con el rótulo en versalitas debajo. Eso resuelve algo de paso: una
 * categoría sin foto no queda en falta, todas pesan igual, y la foto tiene su
 * momento adentro de cada una.
 *
 * En pantalla chica la fila se arrastra de costado en vez de romperse en una
 * grilla: así se lee como se lee el cartel, de izquierda a derecha.
 */
export function IconosCategorias({ lang }: { lang: Idioma }) {
  const dic = getDiccionario(lang);
  const categorias = categoriasActivas();

  return (
    <div className="overflow-hidden rounded-2xl border border-line bg-bg-soft">
      <ul className="no-scrollbar flex overflow-x-auto lg:overflow-visible">
        {categorias.map((c, i) => (
          <li
            key={c.slug}
            className={`shrink-0 basis-[5.5rem] sm:basis-[6.5rem] lg:shrink lg:basis-0 lg:grow ${
              i > 0 ? "border-l border-gold/20" : ""
            }`}
          >
            <Link
              href={`/${lang}/categoria/${c.slug}`}
              className="group flex h-full flex-col items-center gap-3.5 px-2 py-6 text-center transition-colors hover:bg-gold/5 sm:px-3 sm:py-7"
            >
              <IconoDeCategoria
                icono={c.icono}
                className="size-8 shrink-0 text-gold transition-transform duration-300 group-hover:scale-110 sm:size-9"
              />
              <span className="text-[0.625rem] leading-[1.35] font-medium tracking-[0.13em] text-fg/70 uppercase transition-colors group-hover:text-gold-bright">
                {dic.categoriasTexto[c.slug].nombre}
              </span>
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}
