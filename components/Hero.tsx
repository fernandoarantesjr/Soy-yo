"use client";

import { motion, useReducedMotion } from "motion/react";
import { fmt, getDiccionario, type Idioma } from "@/content/i18n";
import { site } from "@/content/site";
import { generalMessage } from "@/lib/whatsapp";
import { FotosTienda } from "./FotosTienda";
import { WhatsAppButton } from "./WhatsAppButton";
import { FacebookIcon, InstagramIcon, PinIcon } from "./icons";

/**
 * El encabezado, en el orden del boceto: primero las dos fotos del local,
 * después el nombre y lo que la tienda dice de sí misma.
 *
 * El fondo es textura y una sola luz tibia fuera de eje — nada que se mueva.
 * Antes acá corría un video de la Costanera; salió cuando llegó el video del
 * interior de la tienda, que cuenta algo de la tienda en vez de la ciudad. El
 * archivo sigue en `public/video/` por si alguna vez vuelve.
 */
export function Hero({ lang }: { lang: Idioma }) {
  const reduced = useReducedMotion();
  const dic = getDiccionario(lang);

  const rise = (delay: number) =>
    reduced
      ? {}
      : {
          initial: { opacity: 0, y: 18 },
          animate: { opacity: 1, y: 0 },
          transition: { duration: 0.8, delay, ease: [0.22, 1, 0.36, 1] as const },
        };

  return (
    <section id="top" className="relative flex flex-col overflow-hidden">
      <div aria-hidden="true" className="absolute inset-0">
        {/* Trama fina, como el hilo de una tela vista de cerca */}
        <div className="absolute inset-0 bg-[repeating-linear-gradient(45deg,var(--texture-line)_0px,var(--texture-line)_1px,transparent_1px,transparent_8px)]" />
        {/* Una sola luz, fuera del centro */}
        <div className="absolute bottom-[-30%] left-[-18%] h-[700px] w-[950px] max-w-[150vw] rounded-[50%] bg-[radial-gradient(closest-side,var(--glow-warm),var(--glow-warm-soft)_52%,transparent)]" />
        <div className="absolute inset-0 bg-[radial-gradient(140%_110%_at_25%_55%,transparent_35%,var(--vignette)_100%)]" />
      </div>

      <div className="relative mx-auto w-full max-w-5xl px-5 pt-20 pb-12 sm:px-8 sm:pt-24 sm:pb-16">
        <motion.div {...rise(0.05)}>
          <FotosTienda lang={lang} />
        </motion.div>

        {/*
          El nombre y las tres frases, en el mismo orden del boceto. Antes acá
          había un título de cartel de tres líneas que subían detrás de una
          máscara: salió porque la tienda pidió simple, y porque lo que ella
          escribió en el papel es esto — el nombre, qué es el local, y las tres
          frases una debajo de la otra.
        */}
        <motion.div {...rise(0.18)} className="mt-10 sm:mt-12">
          <h1>
            <span className="block font-display text-[clamp(2.1rem,5.5vw,3.5rem)] leading-[0.95] font-extrabold tracking-[-0.045em] text-fg">
              {site.name}
            </span>
            <span className="mt-2.5 block font-display text-[clamp(1.05rem,2.6vw,1.6rem)] leading-tight font-light tracking-[-0.02em] text-gold">
              {fmt(dic.hero.subtitulo, { ciudad: site.address.city })}
            </span>
          </h1>
        </motion.div>

        <motion.div
          {...rise(0.3)}
          className="mt-7 flex max-w-xl flex-col gap-1.5 text-base leading-relaxed font-light text-fg/75 sm:text-[1.0625rem]"
        >
          {dic.hero.frases.map((frase) => (
            <p key={frase}>{frase}</p>
          ))}
        </motion.div>

        <div className="mt-9">
          <motion.div {...rise(0.44)} className="flex flex-wrap items-center gap-3">
            <a
              href="#categorias"
              className="inline-flex items-center justify-center gap-2.5 rounded-full bg-gold-fill px-5 py-3.5
                         text-sm leading-none font-medium text-on-gold transition-colors duration-300
                         hover:bg-gold-fill-hover active:scale-[0.98] sm:px-7 sm:py-4 sm:text-[0.9375rem]"
            >
              {dic.hero.verCategorias}
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" className="size-4" aria-hidden="true">
                <path d="M12 5v14M6 13l6 6 6-6" />
              </svg>
            </a>
            <WhatsAppButton
              message={generalMessage(lang)}
              variant="outline"
              srLabel={dic.comun.abreWhatsApp}
              className="!px-5 !py-3.5 !text-sm sm:!px-7 sm:!py-4 sm:!text-[0.9375rem]"
            >
              {dic.hero.escribinos}
            </WhatsAppButton>
          </motion.div>
        </div>
      </div>

      {/* Letrero: pegado al pie de la sección, de punta a punta, como la chapa de un local */}
      <motion.div {...rise(0.55)} className="relative border-t border-line bg-bg/80">
        {/*
          Dos columnas y no tres: el horario salió del cartel. La tienda cambia
          de horario con la temporada y con los eventos de la ciudad, y lo avisa
          en sus redes — un horario fijo acá quedaría viejo sin que nadie se dé
          cuenta, que es peor que no ponerlo.
        */}
        <div className="mx-auto grid max-w-5xl grid-cols-1 divide-y divide-line sm:grid-cols-2 sm:divide-x sm:divide-y-0">
          <a
            href={site.mapsUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="group flex items-start gap-3 px-5 py-4 transition-colors hover:bg-overlay sm:px-8 sm:py-5"
          >
            <PinIcon className="mt-0.5 size-[17px] shrink-0 text-gold" />
            <span className="min-w-0">
              <span className="eyebrow block text-fg/60">{dic.hero.dondeEstamos}</span>
              <span className="mt-1.5 block text-sm leading-snug text-fg group-hover:text-gold-bright">
                {site.address.street}
              </span>
            </span>
          </a>

          {/*
            Instagram y Facebook como botones, no como un dato más.
            La tienda lo pidió así: en Paraguay se usa mucho Facebook, y sus
            redes son donde está el catálogo del día y el horario. Tienen que
            verse como algo para tocar, en la primera pantalla.
          */}
          <div className="flex flex-col justify-center gap-3 px-5 py-4 sm:px-8 sm:py-5">
            <span className="eyebrow block text-fg/60">{dic.hero.seguinos}</span>
            <div className="flex flex-wrap items-center gap-2.5">
              <a
                href={site.instagram}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full border border-gold/35 px-3.5 py-2
                           text-sm leading-none text-fg transition-colors hover:border-gold hover:bg-gold/10
                           hover:text-gold-bright"
              >
                <InstagramIcon className="size-[18px] shrink-0 text-gold" />
                {site.instagramHandle}
              </a>
              {site.facebook ? (
                <a
                  href={site.facebook}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-full border border-gold/35 px-3.5 py-2
                             text-sm leading-none text-fg transition-colors hover:border-gold hover:bg-gold/10
                             hover:text-gold-bright"
                >
                  <FacebookIcon className="size-[18px] shrink-0 text-gold" />
                  Facebook
                </a>
              ) : null}
            </div>
          </div>
        </div>
      </motion.div>
    </section>
  );
}
