import { site } from "@/content/site";
import { generalMessage } from "@/lib/whatsapp";
import { Reveal } from "./Reveal";
import { WhatsAppButton } from "./WhatsAppButton";
import { ArrowIcon, Laurel, PinIcon } from "./icons";

export function Visitanos() {
  return (
    <section id="visitanos" className="relative scroll-mt-20 px-5 py-24 sm:px-8 sm:py-32">
      <div className="mx-auto max-w-7xl">
        <Reveal className="max-w-2xl">
          <Laurel className="h-4 w-20 text-gold/60" />
          <span className="eyebrow mt-5 block text-gold">Visitanos</span>
          <h2 className="mt-4 font-display font-extrabold tracking-[-0.04em] text-[clamp(2rem,5vw,3.35rem)] leading-[1.03] text-cream text-balance">
            Estamos en el centro de {site.address.city}
          </h2>
        </Reveal>

        <div className="mt-12 grid gap-6 lg:mt-14 lg:grid-cols-[1fr_1.15fr]">
          <Reveal className="flex flex-col gap-6">
            <div className="rounded-2xl border border-white/8 bg-ink-card p-7 sm:p-8">
              <span className="eyebrow block text-cream/45">Dirección</span>
              <p className="mt-3 font-display text-xl leading-snug font-semibold tracking-[-0.03em] text-cream sm:text-[1.625rem]">
                {site.address.street}
              </p>
              <p className="mt-2 text-sm text-cream/55">
                {site.address.city}, {site.address.region} — {site.address.country}
              </p>
              <a
                href={site.mapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="group mt-6 inline-flex items-center gap-2 text-sm font-medium text-gold transition-colors hover:text-gold-bright"
              >
                <PinIcon className="size-4" />
                Cómo llegar
                <ArrowIcon className="size-4 transition-transform duration-300 group-hover:translate-x-1" />
              </a>
            </div>

            <div className="rounded-2xl border border-white/8 bg-ink-card p-7 sm:p-8">
              <span className="eyebrow block text-cream/45">Horario de atención</span>
              <dl className="mt-5 space-y-px">
                {site.hours.map((h) => (
                  <div
                    key={h.days}
                    className="flex flex-col gap-1 border-t border-white/8 py-3.5 first:border-t-0 first:pt-0
                               sm:flex-row sm:items-baseline sm:justify-between sm:gap-4"
                  >
                    <dt className="text-sm text-cream/70">{h.days}</dt>
                    <dd
                      className={`text-sm tabular-nums whitespace-nowrap sm:text-right ${
                        h.afternoon ? "text-cream" : "text-cream/40"
                      }`}
                    >
                      {h.morning}
                      {h.afternoon ? (
                        <>
                          <span className="px-1.5 text-cream/30">/</span>
                          {h.afternoon}
                        </>
                      ) : null}
                    </dd>
                  </div>
                ))}
              </dl>
              <WhatsAppButton message={generalMessage} variant="quiet" className="mt-7">
                Consultar por WhatsApp
              </WhatsAppButton>
            </div>
          </Reveal>

          <Reveal delay={0.12} className="min-h-[340px] lg:min-h-0">
            <div className="relative h-full overflow-hidden rounded-2xl border border-gold/20">
              <iframe
                src={site.mapsEmbedUrl}
                title={`Ubicación de ${site.name} en ${site.address.city}`}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                className="h-full min-h-[340px] w-full [filter:grayscale(1)_invert(0.92)_hue-rotate(185deg)_contrast(0.9)_brightness(0.95)]"
              />
              <div className="pointer-events-none absolute inset-0 ring-1 ring-inset ring-white/5" />
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
