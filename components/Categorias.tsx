import { Laurel } from "./icons";
import { IconosCategorias } from "./IconosCategorias";
import { MenuCategorias } from "./MenuCategorias";
import { Reveal } from "./Reveal";

/**
 * El cuerpo del boceto: el menú vertical al costado y, separado por una línea,
 * el recuadro con el título y la fila de pictogramas.
 *
 * La línea entre las dos columnas es literal del dibujo — ahí la tienda trazó
 * el borde del recuadro.
 */
export function Categorias() {
  return (
    <section id="categorias" className="scroll-mt-24 px-5 py-20 sm:px-8 sm:py-28">
      <div className="mx-auto grid max-w-7xl gap-10 lg:grid-cols-[180px_1fr] lg:gap-14">
        <MenuCategorias />

        <div className="lg:border-l lg:border-line lg:pl-14">
          <Reveal className="max-w-2xl">
            <Laurel className="text-gold/70" />
            <span className="eyebrow mt-5 block text-gold">Nuestras categorías</span>
            <h2 className="mt-3 font-display text-[clamp(1.9rem,4.5vw,3.25rem)] leading-[0.95] font-light tracking-[-0.04em] text-fg">
              Souvenirs, remeras y{" "}
              <span className="font-extrabold text-gold">artesanía del Paraguay</span>
            </h2>
            <p className="mt-5 text-base leading-relaxed font-light text-fg/70">
              Entrá en cada categoría para ver fotos, o escribinos y te contamos qué
              hay hoy en la tienda.
            </p>
          </Reveal>

          <div className="mt-10">
            <IconosCategorias />
          </div>
        </div>
      </div>
    </section>
  );
}
