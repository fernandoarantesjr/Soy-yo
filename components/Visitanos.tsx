import { fmt, getDiccionario, type Idioma } from "@/content/i18n";
import { site } from "@/content/site";
import { generalMessage } from "@/lib/whatsapp";
import { Reveal } from "./Reveal";
import { WhatsAppButton } from "./WhatsAppButton";
import { ArrowIcon, Laurel, PinIcon } from "./icons";

export function Visitanos({ lang }: { lang: Idioma }) {
  const dic = getDiccionario(lang);
  const valores = { tienda: site.name, ciudad: site.address.city };

  return (
    <section id="visitanos" className="relative scroll-mt-20 px-5 py-24 sm:px-8 sm:py-32">
      <div className="mx-auto max-w-5xl">
        <Reveal className="max-w-2xl">
          <Laurel className="h-4 w-20 text-gold/60" />
          <span className="eyebrow mt-5 block text-gold">{dic.visitanos.eyebrow}</span>
          <h2 className="mt-4 font-display font-extrabold tracking-[-0.04em] text-[clamp(2rem,5vw,3.35rem)] leading-[1.03] text-fg text-balance">
            {fmt(dic.visitanos.titulo, valores)}
          </h2>
        </Reveal>

        <div className="mt-12 grid gap-6 lg:mt-14 lg:grid-cols-[1fr_1.15fr]">
          <Reveal className="flex flex-col gap-6">
            <div className="rounded-2xl border border-line bg-surface p-7 sm:p-8">
              <span className="eyebrow block text-fg/60">{dic.visitanos.direccion}</span>
              <p className="mt-3 font-display text-xl leading-snug font-semibold tracking-[-0.03em] text-fg sm:text-[1.625rem]">
                {site.address.street}
              </p>
              <p className="mt-2 text-sm text-fg/55">
                {site.address.city}, {site.address.region} — {site.address.country}
              </p>
              <a
                href={site.mapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="group mt-6 inline-flex items-center gap-2 text-sm font-medium text-gold transition-colors hover:text-gold-bright"
              >
                <PinIcon className="size-4" />
                {dic.visitanos.comoLlegar}
                <ArrowIcon className="size-4 transition-transform duration-300 group-hover:translate-x-1" />
              </a>
            </div>

            <div className="rounded-2xl border border-line bg-surface p-7 sm:p-8">
              <span className="eyebrow block text-fg/60">
                {dic.visitanos.horarioAtencion}
              </span>
              <dl className="mt-5 space-y-px">
                {site.hours.map((h) => (
                  <div
                    key={h.dia}
                    className="flex flex-col gap-1 border-t border-line py-3.5 first:border-t-0 first:pt-0
                               sm:flex-row sm:items-baseline sm:justify-between sm:gap-4"
                  >
                    <dt className="text-sm text-fg/70">{dic.visitanos.dias[h.dia]}</dt>
                    <dd
                      className={`text-sm tabular-nums whitespace-nowrap sm:text-right ${
                        h.afternoon ? "text-fg" : "text-fg/60"
                      }`}
                    >
                      {h.morning ?? dic.visitanos.dias.cerrado}
                      {h.afternoon ? (
                        <>
                          <span className="px-1.5 text-fg/45">/</span>
                          {h.afternoon}
                        </>
                      ) : null}
                    </dd>
                  </div>
                ))}
              </dl>
              <WhatsAppButton
                message={generalMessage(lang)}
                variant="quiet"
                srLabel={dic.comun.abreWhatsApp}
                className="mt-7"
              >
                {dic.visitanos.consultar}
              </WhatsAppButton>
            </div>
          </Reveal>

          <Reveal delay={0.12} className="min-h-[340px] lg:min-h-0">
            <div className="relative h-full overflow-hidden rounded-2xl border border-gold/20">
              <iframe
                src={site.mapsEmbedUrl}
                title={fmt(dic.visitanos.mapaTitulo, valores)}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                className="map-frame h-full min-h-[340px] w-full"
              />
              <div className="pointer-events-none absolute inset-0 ring-1 ring-inset ring-line" />
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
