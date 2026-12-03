import Image from "next/image";
import Link from "next/link";
import { categoriasActivas } from "@/content/categorias";
import { Laurel } from "./icons";
import { Reveal } from "./Reveal";

/** Apaga de a poco las otras tarjetas cuando el mouse está sobre una. */
const focus =
  "transition-opacity duration-300 lg:group-hover/grid:opacity-45 lg:hover:opacity-100!";

/**
 * El menú de categorías de la portada — lo que la tienda dibujó como una
 * lista al costado y una fila de iconos. Acá cada categoría es una tarjeta
 * con su foto de portada, y lleva a su propia página.
 */
export function CategoriaGrid() {
  const categorias = categoriasActivas();

  return (
    <section id="categorias" className="scroll-mt-24 px-5 py-20 sm:px-8 sm:py-28">
      <div className="mx-auto max-w-7xl">
        <Reveal className="max-w-2xl">
          <Laurel className="text-gold/70" />
          <span className="eyebrow mt-5 block text-gold">Qué vas a encontrar</span>
          <h2 className="mt-3 font-display text-[clamp(1.9rem,4.5vw,3.25rem)] leading-[0.95] font-light tracking-[-0.04em] text-fg">
            Mirá lo que hay,{" "}
            <span className="font-extrabold text-gold">categoría por categoría</span>
          </h2>
          <p className="mt-5 text-base leading-relaxed font-light text-fg/70">
            Las fotos son de piezas de la tienda. El surtido del día lo subimos a
            nuestras redes.
          </p>
        </Reveal>

        <ul className="group/grid mt-12 grid grid-cols-2 gap-4 sm:gap-5 lg:grid-cols-4">
          {categorias.map((c, i) => (
            <Reveal as="li" key={c.slug} delay={Math.min(i, 5) * 0.07}>
              <Link
                href={`/categoria/${c.slug}`}
                className={`group/card flex h-full flex-col overflow-hidden rounded-2xl border border-line
                            bg-bg-soft hover:border-gold/45 ${focus}`}
              >
                <div className="relative aspect-square overflow-hidden">
                  <Image
                    src={c.fotos[0]}
                    alt={c.nombre}
                    fill
                    sizes="(min-width: 1024px) 300px, 45vw"
                    className="object-contain p-5 drop-shadow-[0_12px_20px_rgba(0,0,0,0.3)]
                               transition-transform duration-500 group-hover/card:scale-[1.04]"
                  />
                </div>
                <div className="flex flex-1 flex-col border-t border-line px-4 py-4">
                  <h3 className="font-display text-base leading-tight font-bold tracking-[-0.02em] text-fg group-hover/card:text-gold-bright sm:text-lg">
                    {c.nombre}
                  </h3>
                  <p className="mt-1.5 text-xs leading-relaxed font-light text-fg/65 sm:text-sm">
                    {c.blurb}
                  </p>
                </div>
              </Link>
            </Reveal>
          ))}
        </ul>
      </div>
    </section>
  );
}
