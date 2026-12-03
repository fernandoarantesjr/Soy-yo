"use client";

import { motion, useReducedMotion } from "motion/react";
import { site } from "@/content/site";
import { generalMessage } from "@/lib/whatsapp";
import { FotosTienda } from "./FotosTienda";
import { HeroVideo } from "./HeroVideo";
import { VerticalReveal } from "./VerticalReveal";
import { WhatsAppButton } from "./WhatsAppButton";
import { ClockIcon, InstagramIcon, PinIcon } from "./icons";

/**
 * Hero sem foto e sem holofote radial.
 *
 * O fundo é textura, não brilho: uma trama fina de fios dourados e uma única
 * luz quente fora de eixo, no canto. O peso visual vem da tipografia grande
 * alinhada à esquerda e da faixa de letreiro colada no pé da seção — que é
 * como uma loja se apresenta na rua, com nome, endereço e horário.
 */
export function Hero() {
  const reduced = useReducedMotion();

  const rise = (delay: number) =>
    reduced
      ? {}
      : {
          initial: { opacity: 0, y: 22 },
          animate: { opacity: 1, y: 0 },
          transition: { duration: 0.9, delay, ease: [0.22, 1, 0.36, 1] as const },
        };

  return (
    <section id="top" className="relative flex min-h-[100svh] flex-col overflow-hidden">
      {/* A Costanera de Encarnación ao fundo, bem apagada */}
      <HeroVideo />

      <div aria-hidden="true" className="absolute inset-0">
        {/* Trama fina, como o fio de um tecido visto de perto */}
        <div className="absolute inset-0 bg-[repeating-linear-gradient(45deg,var(--texture-line)_0px,var(--texture-line)_1px,transparent_1px,transparent_8px)]" />
        {/* Uma luz só, fora do centro: o que tira a cara de holofote de template */}
        <div className="absolute bottom-[-30%] left-[-18%] h-[780px] w-[1050px] max-w-[150vw] rounded-[50%] bg-[radial-gradient(closest-side,var(--glow-warm),var(--glow-warm-soft)_52%,transparent)]" />
        <div className="absolute top-[-24%] right-[-14%] h-[560px] w-[780px] max-w-[120vw] rounded-[50%] bg-[radial-gradient(closest-side,var(--glow-cool),transparent_68%)]" />
        {/* Escurece as quinas e emenda com a faixa dourada de baixo */}
        <div className="absolute inset-0 bg-[radial-gradient(140%_110%_at_25%_55%,transparent_30%,var(--vignette)_100%)]" />
        {/* O vídeo some em direção ao pé, para o letreiro pousar em chão sólido */}
        <div className="absolute inset-0 bg-gradient-to-b from-bg/25 via-bg/10 via-45% to-bg" />
      </div>

      {/* Guarani de pé na borda direita: um detalhe que nenhum template tem */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-1/2 right-0 hidden translate-x-[42%] -translate-y-1/2 rotate-90 lg:block"
      >
        <span className="eyebrow whitespace-nowrap text-gold/30">
          Rohayhu Paraguay · Encarnación
        </span>
      </div>

      <div className="relative flex flex-1 items-center">
        <div className="mx-auto w-full max-w-7xl px-5 pt-28 pb-14 sm:px-8 sm:pt-32 sm:pb-16">
          {/* La fachada y el interior, que es como la tienda pidió abrir la página */}
          <motion.div {...rise(0.05)}>
            <FotosTienda />
          </motion.div>

          <motion.div {...rise(0.18)} className="mt-10 flex items-center gap-4 sm:mt-12">
            <span className="h-px w-10 bg-gold/50 sm:w-16" />
            <span className="eyebrow text-gold">
              Tienda de souvenirs · {site.address.city}
            </span>
          </motion.div>

          <VerticalReveal
            delay={0.26}
            className="mt-7 font-display text-[clamp(2.35rem,8vw,6.75rem)] leading-[0.85] font-light tracking-[-0.05em] text-fg sm:mt-8"
            segments={[
              { text: "Recuerdos" },
              { text: "que nos" },
              { text: "representan", className: "font-extrabold text-gold" },
            ]}
          />

          <div className="mt-9 flex flex-col gap-8 sm:mt-11 lg:flex-row lg:items-end lg:justify-between lg:gap-12">
            <motion.p
              {...rise(0.3)}
              className="max-w-sm text-base leading-relaxed font-light text-fg/70 sm:text-[1.0625rem]"
            >
              Llevarte lo mejor de nuestro país. Productos hechos en Paraguay,
              inspirados en la fauna, la flora y el paisaje.
            </motion.p>

            <motion.div {...rise(0.4)} className="flex flex-wrap items-center gap-3">
              <a
                href="#categorias"
                className="group/btn relative inline-flex items-center justify-center gap-2.5 overflow-hidden rounded-full
                           bg-gold-fill px-5 py-3.5 text-sm leading-none font-medium text-on-gold
                           transition-all duration-300 hover:bg-gold-fill-hover
                           hover:shadow-[0_0_38px_-6px_rgba(198,161,91,0.65)] active:scale-[0.98]
                           after:pointer-events-none after:absolute after:inset-y-0 after:left-0 after:w-1/3 after:-skew-x-12
                           after:bg-gradient-to-r after:from-transparent after:via-white/45 after:to-transparent
                           after:-translate-x-[220%] after:transition-transform after:duration-[900ms] after:ease-out
                           hover:after:translate-x-[420%] motion-reduce:after:hidden
                           sm:px-7 sm:py-4 sm:text-[0.9375rem]"
              >
                <span className="relative">Ver qué tenemos</span>
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" className="relative size-4" aria-hidden="true">
                  <path d="M12 5v14M6 13l6 6 6-6" />
                </svg>
              </a>
              <WhatsAppButton
                message={generalMessage}
                variant="outline"
                className="bg-bg/55 backdrop-blur-sm !px-5 !py-3.5 !text-sm sm:!px-7 sm:!py-4 sm:!text-[0.9375rem]"
              >
                Escribinos
              </WhatsAppButton>
            </motion.div>
          </div>
        </div>
      </div>

      {/* Letreiro: colado no pé da seção, de ponta a ponta, como a placa de uma loja */}
      <motion.div
        {...rise(0.55)}
        className="relative border-t border-line bg-bg/80 backdrop-blur-sm"
      >
        <div className="mx-auto grid max-w-7xl grid-cols-1 divide-y divide-line sm:grid-cols-3 sm:divide-x sm:divide-y-0">
          <a
            href={site.mapsUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="group flex items-start gap-3 px-5 py-4 transition-colors hover:bg-overlay sm:px-8 sm:py-5"
          >
            <PinIcon className="mt-0.5 size-[17px] shrink-0 text-gold" />
            <span className="min-w-0">
              <span className="eyebrow block text-fg/60">Dónde estamos</span>
              <span className="mt-1.5 block text-sm leading-snug text-fg group-hover:text-gold-bright">
                {site.address.street}
              </span>
            </span>
          </a>

          <div className="flex items-start gap-3 px-5 py-4 sm:px-8 sm:py-5">
            <ClockIcon className="mt-0.5 size-[17px] shrink-0 text-gold" />
            <span className="min-w-0">
              <span className="eyebrow block text-fg/60">Horario</span>
              <span className="mt-1.5 block text-sm leading-snug text-fg">
                {site.hoursShort}
              </span>
            </span>
          </div>

          <a
            href={site.instagram}
            target="_blank"
            rel="noopener noreferrer"
            className="group flex items-start gap-3 px-5 py-4 transition-colors hover:bg-overlay sm:px-8 sm:py-5"
          >
            <InstagramIcon className="mt-0.5 size-[17px] shrink-0 text-gold" />
            <span className="min-w-0">
              <span className="eyebrow block text-fg/60">Seguinos</span>
              <span className="mt-1.5 block text-sm leading-snug text-fg group-hover:text-gold-bright">
                {site.instagramHandle}
              </span>
            </span>
          </a>
        </div>
      </motion.div>
    </section>
  );
}
