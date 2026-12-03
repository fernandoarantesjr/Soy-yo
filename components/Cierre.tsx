import { site } from "@/content/site";
import { generalMessage } from "@/lib/whatsapp";
import { Reveal } from "./Reveal";
import { WhatsAppButton } from "./WhatsAppButton";
import { FacebookIcon, InstagramIcon, Laurel } from "./icons";

/**
 * Último empurrão antes do rodapé, com um arco de luz dourada no pé da seção.
 */
export function Cierre() {
  const arc =
    "pointer-events-none absolute -bottom-[280px] left-1/2 h-[540px] w-[1200px] " +
    "max-w-[170vw] -translate-x-1/2 rounded-[50%]";

  return (
    <section className="relative overflow-hidden border-t border-line px-5 py-24 text-center sm:px-8 sm:py-32">
      <div
        aria-hidden="true"
        className={`${arc} bg-[radial-gradient(closest-side,var(--glow-warm),var(--glow-warm-soft)_38%,transparent_68%)]`}
      />
      <div aria-hidden="true" className={`${arc} border-t border-gold/30`} />

      <Reveal className="relative mx-auto max-w-2xl">
        <Laurel className="mx-auto h-4 w-24 text-gold/60" />
        <h2 className="mt-6 font-display font-extrabold tracking-[-0.04em] text-[clamp(2rem,5.2vw,3.6rem)] leading-[1.03] text-fg text-balance">
          ¿Vamos a elegir la tuya?
        </h2>
        <p className="mx-auto mt-5 max-w-md text-[1.0625rem] leading-relaxed font-light text-fg/65">
          Escribinos y te mostramos modelos, talles y precios al toque. Sin compromiso.
        </p>
        <WhatsAppButton message={generalMessage} className="mt-9">
          Escribinos por WhatsApp
        </WhatsAppButton>

        <p className="mt-7 flex flex-wrap items-center justify-center gap-x-5 gap-y-2 text-sm text-fg/60">
          <span>O mirá el catálogo del día en</span>
          <a
            href={site.instagram}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 text-fg/80 transition-colors hover:text-gold-bright"
          >
            <InstagramIcon className="size-4 text-gold" />
            Instagram
          </a>
          {site.facebook ? (
            <a
              href={site.facebook}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 text-fg/80 transition-colors hover:text-gold-bright"
            >
              <FacebookIcon className="size-4 text-gold" />
              Facebook
            </a>
          ) : null}
        </p>
      </Reveal>
    </section>
  );
}
