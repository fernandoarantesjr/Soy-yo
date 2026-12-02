import Image from "next/image";
import { cantidadFotos, pieces, precioFormateado } from "@/content/pieces";
import { site } from "@/content/site";
import { generalMessage, pieceMessage } from "@/lib/whatsapp";
import { AbrirPieza } from "./AbrirPieza";
import { Destacados } from "./Destacados";
import { PiezaDialogProvider } from "./PieceDialog";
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
    <PiezaDialogProvider>
      <section id="vitrina" className="relative scroll-mt-20 py-24 sm:py-32">
      <div className="px-5 sm:px-8">
        <Reveal className="mx-auto max-w-2xl text-center">
          <Laurel className="mx-auto h-4 w-24 text-gold/60" />
          <span className="eyebrow mt-5 block text-gold">Piezas exclusivas</span>
          <h2 className="mt-4 font-display font-extrabold tracking-[-0.04em] text-[clamp(2rem,5vw,3.35rem)] leading-[1.03] text-fg text-balance">
            Elegí tu pieza y pedila en un toque
          </h2>
          <p className="mx-auto mt-5 max-w-lg text-[1.0625rem] leading-relaxed font-light text-fg/65">
            Tocá la pieza que te gustó y se abre WhatsApp con el mensaje ya escrito.
            Sin mandar capturas, sin explicar cuál era.
          </p>
        </Reveal>
      </div>

      {/* Lo más pedido: pasa solo, y se puede arrastrar */}
      {destacadas.length > 0 ? (
        <Reveal className="mt-12 sm:mt-14">
          <h3 className="eyebrow mb-5 px-5 text-center text-fg/60 sm:mb-6 sm:px-8">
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

        <ul className="group/grid mt-8 grid grid-cols-1 gap-5 sm:mt-10 sm:grid-cols-2 lg:grid-cols-3 lg:gap-6">
          {pieces.map((piece, i) => (
            <Reveal
              as="li"
              key={piece.id}
              delay={Math.min(i, 5) * 0.07}
              className={`${focus} ${piece.featured ? "sm:col-span-2" : ""}`}
            >
              <article
                className="group relative flex h-full flex-col overflow-hidden rounded-2xl border border-line
                           bg-surface transition-[transform,border-color] duration-400 ease-out
                           hover:-translate-y-1 hover:border-gold/40"
              >
                <AbrirPieza pieza={piece} className="flex flex-1 flex-col text-left">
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
                          : "(min-width: 1024px) 31vw, (min-width: 640px) 48vw, 100vw"
                      }
                      className="object-cover transition-transform duration-[900ms] ease-out
                                 motion-safe:group-hover:scale-[1.06]"
                    />
                    {piece.badge ? (
                      <span className="eyebrow absolute top-4 left-4 rounded-full border border-gold/35 bg-bg/70 px-3 py-1.5 text-gold backdrop-blur-sm">
                        {piece.badge}
                      </span>
                    ) : null}
                    {cantidadFotos(piece) > 1 ? (
                      <span className="absolute right-4 bottom-4 rounded-full bg-black/55 px-2.5 py-1 text-[0.6875rem] font-medium text-white tabular-nums">
                        {cantidadFotos(piece)} fotos
                      </span>
                    ) : null}
                  </div>

                  <div className="flex flex-1 flex-col px-5 pt-5 sm:px-6 sm:pt-6">
                    <h4 className="font-display text-lg font-bold tracking-[-0.025em] text-fg transition-colors duration-300 group-hover:text-gold-bright sm:text-xl">
                      {piece.name}
                    </h4>
                    <p className="mt-2 flex-1 text-sm leading-relaxed text-fg/60">
                      {piece.blurb}
                    </p>
                    {site.mostrarPrecios ? (
                      <span className="mt-4 block font-display text-lg font-bold tracking-[-0.02em] text-gold">
                        {precioFormateado(piece)}
                      </span>
                    ) : null}
                  </div>
                </AbrirPieza>

                <div className="p-5 pt-4 sm:p-6 sm:pt-4">
                  <WhatsAppButton
                    message={pieceMessage(piece.name)}
                    variant="quiet"
                    srLabel={`Pedir ${piece.name} por WhatsApp — abre en una pestaña nueva`}
                  >
                    Pedir por WhatsApp
                  </WhatsAppButton>
                </div>
              </article>
            </Reveal>
          ))}

          {/* Cierra la grilla y recoge a quien no encontró lo suyo */}
          <Reveal as="li" delay={0.1} className={`${focus} lg:col-span-3`}>
            <article
              className="flex h-full flex-col justify-center rounded-2xl border border-gold/25
                         bg-[radial-gradient(120%_100%_at_0%_0%,var(--tint-card),transparent_60%)]
                         p-7 sm:p-8"
            >
              <div>
                <Laurel className="h-4 w-20 text-gold/60" />
                <h4 className="mt-5 font-display text-xl leading-tight font-bold tracking-[-0.025em] text-fg sm:text-2xl">
                  Hay mucho más en la tienda
                </h4>
                <p className="mt-3 text-sm leading-relaxed text-fg/65">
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
    </PiezaDialogProvider>
  );
}
