import { fmt, getDiccionario, type Idioma } from "@/content/i18n";
import { site } from "@/content/site";
import { generalMessage, waLink } from "@/lib/whatsapp";
import { FacebookIcon, InstagramIcon, Laurel, WhatsAppIcon } from "./icons";
import { Reveal } from "./Reveal";

/**
 * La sección "Contacto" del pie del boceto: WhatsApp, Facebook e Instagram en
 * iconos redondos, tal como los dibujó la tienda.
 *
 * El de Facebook aparece recién cuando haya link cargado en content/site.ts.
 */
export function Contacto({ lang }: { lang: Idioma }) {
  const dic = getDiccionario(lang);

  const canales = [
    {
      nombre: "WhatsApp",
      detalle: dic.contacto.whatsappDetalle,
      href: waLink(generalMessage(lang)),
      Icono: WhatsAppIcon,
    },
    {
      nombre: "Instagram",
      detalle: site.instagramHandle,
      href: site.instagram,
      Icono: InstagramIcon,
    },
    ...(site.facebook
      ? [
          {
            nombre: "Facebook",
            detalle: fmt(dic.contacto.facebookDetalle, { tienda: site.name }),
            href: site.facebook,
            Icono: FacebookIcon,
          },
        ]
      : []),
  ];

  return (
    <section
      id="contacto"
      className="scroll-mt-24 border-t border-line px-5 py-20 sm:px-8 sm:py-24"
    >
      <div className="mx-auto max-w-5xl">
        <Reveal className="text-center">
          <Laurel className="mx-auto h-4 w-24 text-gold/60" />
          <span className="eyebrow mt-5 block text-gold">{dic.contacto.eyebrow}</span>
          <h2 className="mt-3 font-display text-[clamp(1.75rem,4vw,2.75rem)] leading-[1] font-light tracking-[-0.04em] text-fg">
            {dic.contacto.tituloA}{" "}
            <span className="font-extrabold text-gold">{dic.contacto.tituloB}</span>
          </h2>
          <p className="mx-auto mt-5 max-w-md text-base leading-relaxed font-light text-fg/65">
            {dic.contacto.bajada}
          </p>
        </Reveal>

        <ul className="mx-auto mt-12 grid max-w-3xl grid-cols-1 gap-4 sm:grid-cols-3">
          {canales.map(({ nombre, detalle, href, Icono }, i) => (
            <Reveal as="li" key={nombre} delay={i * 0.07}>
              <a
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex h-full flex-col items-center rounded-2xl border border-line bg-bg-soft
                           px-5 py-8 text-center transition-colors hover:border-gold/50 hover:bg-gold/5"
              >
                <span
                  aria-hidden="true"
                  className="flex size-14 items-center justify-center rounded-full border border-gold/35 text-gold
                             transition-transform duration-300 group-hover:scale-110"
                >
                  <Icono className="size-6" />
                </span>
                <span className="mt-4 font-display text-lg font-bold tracking-[-0.02em] text-fg group-hover:text-gold-bright">
                  {nombre}
                </span>
                <span className="mt-1 text-sm font-light text-fg/60">{detalle}</span>
              </a>
            </Reveal>
          ))}
        </ul>
      </div>
    </section>
  );
}
