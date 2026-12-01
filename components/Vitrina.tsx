import Image from "next/image";
import { pieces } from "@/content/pieces";
import { generalMessage, pieceMessage } from "@/lib/whatsapp";
import { Destacados } from "./Destacados";
import { Reveal } from "./Reveal";
import { WhatsAppButton } from "./WhatsAppButton";
import { Laurel } from "./icons";

/**
 * Ao passar o mouse numa peça, as outras apagam. Só no desktop.
 * É só opacidade de propósito: `filter: blur()` obriga o navegador a redesenhar
 * a imagem inteira a cada quadro e engasga com oito cards ao mesmo tempo.
 */
const focus =
  "transition-opacity duration-500 " +
  "lg:group-hover/grid:opacity-45 lg:hover:opacity-100!";

export function Vitrina() {
  const destacadas = pieces.filter((p) => p.destacado);

  return (
    <section id="vitrina" className="relative scroll-mt-20 py-24 sm:py-32">
      <div className="px-5 sm:px-8">
        <Reveal className="mx-auto max-w-2xl text-center">
          <Laurel className="mx-auto h-4 w-24 text-gold/60" />
          <span className="eyebrow mt-5 block text-gold">Piezas exclusivas</span>
          <h2 className="mt-4 font-display font-extrabold tracking-[-0.04em] text-[clamp(2rem,5vw,3.35rem)] leading-[1.03] text-cream text-balance">
            Elegí tu pieza y pedila en un toque
          </h2>
          <p className="mx-auto mt-5 max-w-lg text-[1.0625rem] leading-relaxed font-light text-cream/65">
            Tocá la pieza que te gustó y se abre WhatsApp con el mensaje ya escrito.
            Sin mandar capturas, sin explicar cuál era.
          </p>
        </Reveal>
      </div>

      {/* Lo más pedido: pasa solo, y se puede arrastrar */}
      {destacadas.length > 0 ? (
        <Reveal className="mt-12 sm:mt-14">
          <h3 className="eyebrow mb-5 px-5 text-center text-cream/45 sm:mb-6 sm:px-8">
            Lo más pedido
          </h3>
          <Destacados pieces={destacadas} />
        </Reveal>
      ) : null}

      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <Reveal className="mt-20 flex items-center gap-5 sm:mt-24">
          <h3 className="eyebrow shrink-0 text-gold">Catálogo completo</h3>
          <span className="rule-gold flex-1" />
        </Reveal>

        <ul className="group/grid mt-8 grid grid-cols-1 gap-5 sm:mt-10 sm:grid-cols-2 lg:grid-cols-4 lg:gap-6">
          {pieces.map((piece, i) => (
            <Reveal
              as="li"
              key={piece.id}
              delay={Math.min(i, 5) * 0.07}
              className={`${focus} ${piece.featured ? "sm:col-span-2" : ""}`}
            >
              <article
                className="group relative flex h-full flex-col overflow-hidden rounded-2xl border border-white/8
                           bg-ink-card transition-[transform,border-color] duration-400 ease-out
                           hover:-translate-y-1 hover:border-gold/40"
              >
                <div
                  className={`relative overflow-hidden ${
                    piece.featured ? "aspect-4/3 sm:aspect-16/9" : "aspect-4/5"
                  }`}
                >
                  <Image
                    src={piece.image}
                    alt={piece.alt}
                    fill
                    sizes={
                      piece.featured
                        ? "(min-width: 1024px) 48vw, 100vw"
                        : "(min-width: 1024px) 23vw, (min-width: 640px) 48vw, 100vw"
                    }
                    className="object-cover transition-transform duration-[900ms] ease-out
                               motion-safe:group-hover:scale-[1.06]"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-ink-card via-ink-card/15 to-transparent" />
                  {piece.badge ? (
                    <span className="eyebrow absolute top-4 left-4 rounded-full border border-gold/35 bg-ink/70 px-3 py-1.5 text-gold backdrop-blur-sm">
                      {piece.badge}
                    </span>
                  ) : null}
                </div>

                <div className="flex flex-1 flex-col p-5 sm:p-6">
                  <h4 className="font-display text-lg font-bold tracking-[-0.025em] text-cream transition-colors duration-300 group-hover:text-gold-bright sm:text-xl">
                    {piece.name}
                  </h4>
                  <p className="mt-2 flex-1 text-sm leading-relaxed text-cream/60">
                    {piece.blurb}
                  </p>
                  <WhatsAppButton
                    message={pieceMessage(piece.name)}
                    variant="quiet"
                    className="mt-6"
                    srLabel={`Pedir ${piece.name} por WhatsApp — abre en una pestaña nueva`}
                  >
                    Pedir por WhatsApp
                  </WhatsAppButton>
                </div>
              </article>
            </Reveal>
          ))}

          {/* Cierra la grilla y recoge a quien no encontró lo suyo */}
          <Reveal as="li" delay={0.1} className={focus}>
            <article
              className="flex h-full flex-col justify-center rounded-2xl border border-gold/25
                         bg-[radial-gradient(120%_100%_at_0%_0%,rgba(198,161,91,0.16),transparent_60%)]
                         p-7 sm:p-8"
            >
              <div>
                <Laurel className="h-4 w-20 text-gold/60" />
                <h4 className="mt-5 font-display text-xl leading-tight font-bold tracking-[-0.025em] text-cream sm:text-2xl">
                  Hay mucho más en la tienda
                </h4>
                <p className="mt-3 text-sm leading-relaxed text-cream/65">
                  Lo que ves acá es una parte. Escribinos y te mostramos lo que tenemos
                  disponible, con precios y talles.
                </p>
              </div>
              <WhatsAppButton message={generalMessage} className="mt-7 w-full">
                Ver qué más hay
              </WhatsAppButton>
            </article>
          </Reveal>
        </ul>
      </div>
    </section>
  );
}
