import Image from "next/image";
import { site } from "@/content/site";
import { generalMessage, waLink } from "@/lib/whatsapp";
import { FacebookIcon, InstagramIcon, Laurel, WhatsAppIcon } from "./icons";

export function Footer() {
  return (
    <footer className="border-t border-line bg-bg-soft px-5 pt-16 pb-16 sm:px-8 sm:pb-6">
      <div className="mx-auto max-w-7xl">
        <div className="flex flex-col items-center text-center">
          <Image
            src="/img/logo.jpg"
            alt=""
            width={72}
            height={72}
            className="size-16 rounded-full ring-1 ring-gold/25"
          />
          <p className="eyebrow mt-5 text-gold/75">{site.tagline}</p>
          <Laurel className="mt-6 h-4 w-28 text-gold/35" />

          <div className="mt-8 flex items-center gap-3">
            <a
              href={waLink(generalMessage)}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Escribinos por WhatsApp"
              className="flex size-11 items-center justify-center rounded-full border border-line text-fg/70 transition-all duration-300 hover:border-gold/50 hover:text-gold"
            >
              <WhatsAppIcon className="size-[18px]" />
            </a>
            <a
              href={site.instagram}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`Seguinos en Instagram, ${site.instagramHandle}`}
              className="flex size-11 items-center justify-center rounded-full border border-line text-fg/70 transition-all duration-300 hover:border-gold/50 hover:text-gold"
            >
              <InstagramIcon className="size-[18px]" />
            </a>
            {/* Aparece recién cuando haya link cargado en content/site.ts */}
            {site.facebook ? (
              <a
                href={site.facebook}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`Seguinos en Facebook, ${site.name}`}
                className="flex size-11 items-center justify-center rounded-full border border-line text-fg/70 transition-all duration-300 hover:border-gold/50 hover:text-gold"
              >
                <FacebookIcon className="size-[18px]" />
              </a>
            ) : null}
          </div>
        </div>

        <div className="rule-gold mt-12" />

        <div className="mt-7 flex flex-col items-center gap-3 text-center sm:flex-row sm:justify-between sm:text-left">
          <p className="text-xs leading-relaxed text-fg/60">
            {site.address.street} · {site.address.city}, {site.address.region}, {site.address.country}
          </p>
          <p className="text-xs text-fg/60">
            © {site.name}. Hecho en Paraguay 🇵🇾
          </p>
        </div>
      </div>

      {/* A marca em tamanho grande, cortada pela borda de baixo */}
      <div aria-hidden="true" className="mt-12 overflow-hidden select-none sm:mt-16">
        <p className="text-gold-grad translate-y-[18%] text-center font-display text-[clamp(4rem,17.5vw,13rem)] leading-[0.8] font-black tracking-[-0.06em] uppercase [opacity:var(--wordmark-opacity)]">
          Soy&nbsp;Yo
        </p>
      </div>
    </footer>
  );
}
