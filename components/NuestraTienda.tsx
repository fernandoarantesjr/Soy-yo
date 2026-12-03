import { fmt, getDiccionario, type Idioma } from "@/content/i18n";
import { site } from "@/content/site";
import { Laurel } from "./icons";
import { Reveal } from "./Reveal";

/**
 * El bloque de texto corrido.
 *
 * Es lo que la referencia que eligió la tienda (riocopamoda.com.br) hace en su
 * sección "NOSSA LOJA", y es lo que más le falta a esta página: sin esto casi
 * no hay texto, y Google encuentra un negocio por las palabras escritas en la
 * página, no por las fotos.
 *
 * Las palabras de acá son las que la gente escribe en el buscador, en cada
 * idioma. Nada inventado: ni cantidad de reseñas ni premios. Eso llega cuando
 * exista la ficha de Google.
 */
export function NuestraTienda({ lang }: { lang: Idioma }) {
  const dic = getDiccionario(lang);
  const valores = {
    tienda: site.name,
    ciudad: site.address.city,
    region: site.address.region,
    calle: site.address.street,
  };

  return (
    <section className="border-t border-line px-5 py-20 sm:px-8 sm:py-24">
      <div className="mx-auto max-w-3xl">
        <Reveal>
          <Laurel className="text-gold/70" />
          <span className="eyebrow mt-5 block text-gold">{dic.tienda.eyebrow}</span>
          <h2 className="mt-3 font-display text-[clamp(1.75rem,4vw,2.75rem)] leading-[1] font-light tracking-[-0.04em] text-fg">
            {dic.tienda.tituloA}{" "}
            <span className="font-extrabold text-gold">{dic.tienda.tituloB}</span>
          </h2>

          <div className="mt-7 flex flex-col gap-5 text-[1.0625rem] leading-relaxed font-light text-fg/70">
            <p>{fmt(dic.tienda.p1, valores)}</p>
            <p>{fmt(dic.tienda.p2, valores)}</p>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
