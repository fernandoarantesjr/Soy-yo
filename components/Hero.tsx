"use client";

import { motion, useReducedMotion } from "motion/react";
import { site } from "@/content/site";
import { generalMessage } from "@/lib/whatsapp";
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
      <div aria-hidden="true" className="absolute inset-0">
        {/* Trama fina, como o fio de um tecido visto de perto */}
        <div className="absolute inset-0 bg-[repeating-linear-gradient(45deg,rgba(198,161,91,0.05)_0px,rgba(198,161,91,0.05)_1px,transparent_1px,transparent_8px)]" />
        {/* Uma luz só, fora do centro: o que tira a cara de holofote de template */}
        <div className="absolute bottom-[-30%] left-[-18%] h-[780px] w-[1050px] max-w-[150vw] rounded-[50%] bg-[radial-gradient(closest-side,rgba(140,107,49,0.34),rgba(140,107,49,0.09)_52%,transparent)]" />
        <div className="absolute top-[-24%] right-[-14%] h-[560px] w-[780px] max-w-[120vw] rounded-[50%] bg-[radial-gradient(closest-side,rgba(198,161,91,0.14),transparent_68%)]" />
        {/* Escurece as quinas e emenda com a faixa dourada de baixo */}
        <div className="absolute inset-0 bg-[radial-gradient(140%_110%_at_25%_55%,transparent_30%,rgba(10,9,7,0.82)_100%)]" />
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
        <div className="mx-auto w-full max-w-7xl px-5 pt-32 pb-14 sm:px-8 sm:pt-36 sm:pb-16">
          <motion.div {...rise(0.05)} className="flex items-center gap-4">
            <span className="h-px w-10 bg-gold/50 sm:w-16" />
            <span className="eyebrow text-gold">Tienda en {site.address.city}</span>
          </motion.div>

          <VerticalReveal
            delay={0.18}
            className="mt-7 max-w-[15ch] font-display text-[clamp(3rem,10.5vw,8.5rem)] leading-[0.88] font-light tracking-[-0.055em] text-cream sm:mt-8"
            segments={[
              { text: "La esencia de Paraguay" },
              { text: "en cada detalle", className: "font-extrabold text-gold" },
            ]}
          />

          <div className="mt-9 flex flex-col gap-8 sm:mt-11 lg:flex-row lg:items-end lg:justify-between lg:gap-12">
            <motion.p
              {...rise(0.3)}
              className="max-w-sm text-base leading-relaxed font-light text-cream/70 sm:text-[1.0625rem]"
            >
              Remeras, suvenires y recuerdos hechos acá. Un pedacito de nuestra tierra
              para llevar siempre con vos.
            </motion.p>

            <motion.div {...rise(0.4)} className="flex flex-wrap items-center gap-3">
              <a
                href="#vitrina"
                className="group/btn relative inline-flex items-center justify-center gap-2.5 overflow-hidden rounded-full
                           bg-gold px-5 py-3.5 text-sm leading-none font-medium text-ink
                           transition-all duration-300 hover:bg-gold-bright
                           hover:shadow-[0_0_38px_-6px_rgba(198,161,91,0.65)] active:scale-[0.98]
                           after:pointer-events-none after:absolute after:inset-y-0 after:left-0 after:w-1/3 after:-skew-x-12
                           after:bg-gradient-to-r after:from-transparent after:via-white/45 after:to-transparent
                           after:-translate-x-[220%] after:transition-transform after:duration-[900ms] after:ease-out
                           hover:after:translate-x-[420%] motion-reduce:after:hidden
                           sm:px-7 sm:py-4 sm:text-[0.9375rem]"
              >
                <span className="relative">Ver las piezas</span>
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" className="relative size-4" aria-hidden="true">
                  <path d="M12 5v14M6 13l6 6 6-6" />
                </svg>
              </a>
              <WhatsAppButton
                message={generalMessage}
                variant="outline"
                className="!px-5 !py-3.5 !text-sm sm:!px-7 sm:!py-4 sm:!text-[0.9375rem]"
              >
                Escribinos
              </WhatsAppButton>
            </motion.div>
          </div>
        </div>
      </div>

      {/* Letreiro: colado no pé da seção, de ponta a ponta, como a placa de uma loja */}
      <motion.div {...rise(0.55)} className="relative border-t border-white/10">
        <div className="mx-auto grid max-w-7xl grid-cols-1 divide-y divide-white/10 sm:grid-cols-3 sm:divide-x sm:divide-y-0">
          <a
            href={site.mapsUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="group flex items-start gap-3 px-5 py-4 transition-colors hover:bg-white/[0.04] sm:px-8 sm:py-5"
          >
            <PinIcon className="mt-0.5 size-[17px] shrink-0 text-gold" />
            <span className="min-w-0">
              <span className="eyebrow block text-cream/40">Dónde estamos</span>
              <span className="mt-1.5 block text-sm leading-snug text-cream group-hover:text-gold-bright">
                {site.address.street}
              </span>
            </span>
          </a>

          <div className="flex items-start gap-3 px-5 py-4 sm:px-8 sm:py-5">
            <ClockIcon className="mt-0.5 size-[17px] shrink-0 text-gold" />
            <span className="min-w-0">
              <span className="eyebrow block text-cream/40">Horario</span>
              <span className="mt-1.5 block text-sm leading-snug text-cream">
                {site.hoursShort}
              </span>
            </span>
          </div>

          <a
            href={site.instagram}
            target="_blank"
            rel="noopener noreferrer"
            className="group flex items-start gap-3 px-5 py-4 transition-colors hover:bg-white/[0.04] sm:px-8 sm:py-5"
          >
            <InstagramIcon className="mt-0.5 size-[17px] shrink-0 text-gold" />
            <span className="min-w-0">
              <span className="eyebrow block text-cream/40">Seguinos</span>
              <span className="mt-1.5 block text-sm leading-snug text-cream group-hover:text-gold-bright">
                {site.instagramHandle}
              </span>
            </span>
          </a>
        </div>
      </motion.div>
    </section>
  );
}
