import { getDiccionario, type Idioma } from "@/content/i18n";
import { Laurel } from "./icons";
import { IconosCategorias } from "./IconosCategorias";
import { Reveal } from "./Reveal";

/**
 * La fila de categorías del boceto.
 *
 * El menú al costado no está acá: vive en `components/Sidebar.tsx` y acompaña
 * todo el sitio, que es como lo dibujó la tienda.
 */
export function Categorias({ lang }: { lang: Idioma }) {
  const dic = getDiccionario(lang);

  return (
    <section id="categorias" className="scroll-mt-24 px-5 py-20 sm:px-8 sm:py-24">
      <div className="mx-auto max-w-5xl">
        <Reveal className="max-w-2xl">
          <Laurel className="text-gold/70" />
          <span className="eyebrow mt-5 block text-gold">{dic.categorias.eyebrow}</span>
          <h2 className="mt-3 font-display text-[clamp(1.9rem,4.5vw,3rem)] leading-[0.95] font-light tracking-[-0.04em] text-fg">
            {dic.categorias.tituloA}{" "}
            <span className="font-extrabold text-gold">{dic.categorias.tituloB}</span>
          </h2>
          <p className="mt-5 text-base leading-relaxed font-light text-fg/70">
            {dic.categorias.bajada}
          </p>
        </Reveal>

        <div className="mt-10">
          <IconosCategorias lang={lang} />
        </div>
      </div>
    </section>
  );
}
