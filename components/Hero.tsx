"use client";

import { motion, useReducedMotion } from "motion/react";
import { site } from "@/content/site";
import { generalMessage } from "@/lib/whatsapp";
import { FotosTienda } from "./FotosTienda";
import { VerticalReveal } from "./VerticalReveal";
import { WhatsAppButton } from "./WhatsAppButton";
import { ClockIcon, InstagramIcon, PinIcon } from "./icons";

/**
 * El encabezado, en el orden del boceto: primero las dos fotos del local,
 * después el nombre y lo que la tienda dice de sí misma.
 *
 * El fondo es textura y una sola luz tibia fuera de eje — nada que se mueva.
 * Antes acá corría un video de la Costanera; salió cuando llegó el video del
 * interior de la tienda, que cuenta algo de la tienda en vez de la ciudad. El
 * archivo sigue en `public/video/` por si alguna vez vuelve.
 */
export function Hero() {
  const reduced = useReducedMotion();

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

      <div className="relative mx-auto w-full max-w-7xl px-5 pt-28 pb-12 sm:px-8 sm:pt-32 sm:pb-16">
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
          className="mt-6 font-display text-[clamp(2.1rem,7vw,5.5rem)] leading-[0.88] font-light tracking-[-0.05em] text-fg sm:mt-7"
          segments={[
            { text: "Recuerdos" },
            { text: "que nos" },
            { text: "representan", className: "font-extrabold text-gold" },
          ]}
        />

        <div className="mt-8 flex flex-col gap-7 sm:mt-10 lg:flex-row lg:items-end lg:justify-between lg:gap-12">
          <motion.p
            {...rise(0.36)}
            className="max-w-md text-base leading-relaxed font-light text-fg/70 sm:text-[1.0625rem]"
          >
            Llevá contigo lo mejor de nuestro país. Productos hechos en Paraguay,
            inspirados en la fauna, la flora y el paisaje.
          </motion.p>

          <motion.div {...rise(0.44)} className="flex flex-wrap items-center gap-3">
            <a
              href="#categorias"
              className="inline-flex items-center justify-center gap-2.5 rounded-full bg-gold-fill px-5 py-3.5
                         text-sm leading-none font-medium text-on-gold transition-colors duration-300
                         hover:bg-gold-fill-hover active:scale-[0.98] sm:px-7 sm:py-4 sm:text-[0.9375rem]"
            >
              Ver qué tenemos
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" className="size-4" aria-hidden="true">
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

      {/* Letrero: pegado al pie de la sección, de punta a punta, como la chapa de un local */}
      <motion.div {...rise(0.55)} className="relative border-t border-line bg-bg/80">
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
