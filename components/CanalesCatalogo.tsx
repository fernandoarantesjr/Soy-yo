import { site } from "@/content/site";
import { generalMessage, waLink } from "@/lib/whatsapp";
import { FacebookIcon, InstagramIcon, WhatsAppIcon } from "./icons";

/**
 * "El catálogo al día está en nuestras redes".
 *
 * Es el pedido textual de la tienda: el sitio muestra qué tipo de cosas hay,
 * y el catálogo que cambia todas las semanas vive en WhatsApp, Instagram y
 * Facebook, que son los canales que la tienda mantiene al día.
 *
 * Por eso va al final de cada categoría y también en la portada.
 */
export function CanalesCatalogo({ className = "" }: { className?: string }) {
  const canales = [
    {
      nombre: "WhatsApp",
      href: waLink(generalMessage),
      Icono: WhatsAppIcon,
      detalle: "Te pasamos fotos y precios al toque",
    },
    {
      nombre: "Instagram",
      href: site.instagram,
      Icono: InstagramIcon,
      detalle: site.instagramHandle,
    },
    // El de Facebook solo aparece cuando hay link cargado en content/site.ts.
    ...(site.facebook
      ? [
          {
            nombre: "Facebook",
            href: site.facebook,
            Icono: FacebookIcon,
            detalle: "Catálogo completo",
          },
        ]
      : []),
  ];

  return (
    <div
      className={`rounded-2xl border border-line bg-bg-soft px-6 py-8 sm:px-10 sm:py-10 ${className}`}
    >
      <span className="eyebrow text-gold">Catálogo actualizado</span>
      <h2 className="mt-3 font-display text-xl leading-tight font-bold tracking-[-0.02em] text-fg sm:text-2xl">
        Lo que tenemos hoy está en nuestras redes
      </h2>
      <p className="mt-3 max-w-xl text-sm leading-relaxed font-light text-fg/70">
        Las fotos de acá son una muestra. El surtido cambia seguido, así que el
        catálogo completo y al día lo subimos a nuestros canales — escribinos y
        te contamos qué hay ahora.
      </p>

      <ul className="mt-7 grid grid-cols-1 gap-3 sm:grid-cols-3">
        {canales.map(({ nombre, href, Icono, detalle }) => (
          <li key={nombre}>
            <a
              href={href}
              target="_blank"
              rel="noopener noreferrer"
              className="group flex items-center gap-3 rounded-xl border border-line px-4 py-3.5
                         transition-colors hover:border-gold/55 hover:bg-gold/10"
            >
              <Icono className="size-5 shrink-0 text-gold" />
              <span className="min-w-0">
                <span className="block text-sm font-medium text-fg group-hover:text-gold-bright">
                  {nombre}
                </span>
                <span className="block truncate text-xs text-fg/60">{detalle}</span>
              </span>
            </a>
          </li>
        ))}
      </ul>
    </div>
  );
}
