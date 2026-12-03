import Link from "next/link";
import { categoriasActivas } from "@/content/categorias";
import { categoriaMessage, waLink } from "@/lib/whatsapp";
import { IconoDeCategoria } from "./iconsCategorias";
import { WhatsAppIcon } from "./icons";
import { Reveal } from "./Reveal";

/**
 * La fila de pictogramas rotulados del medio del boceto.
 *
 * Son iconos y no fotos, y eso resuelve algo: una categoría sin foto no queda
 * en falta. La foto tiene su momento adentro de la categoría; acá todas pesan
 * igual, que es como estaban dibujadas.
 *
 * El "Consultar" al pie de cada una es el equivalente del botón CONSULTAR de
 * riocopamoda.com.br, la referencia que eligió la tienda: abre WhatsApp
 * diciendo qué estaba mirando la persona, sin precio ni stock de por medio.
 */
export function IconosCategorias() {
  const categorias = categoriasActivas();

  return (
    <ul className="grid grid-cols-2 gap-3 sm:grid-cols-4 sm:gap-4">
      {categorias.map((c, i) => (
        <Reveal as="li" key={c.slug} delay={Math.min(i, 5) * 0.05}>
          <div className="flex h-full flex-col rounded-2xl border border-line bg-bg-soft p-4 transition-colors hover:border-gold/45 sm:p-5">
            <Link href={`/categoria/${c.slug}`} className="group flex flex-1 flex-col">
              <IconoDeCategoria
                icono={c.icono}
                className="size-9 text-gold transition-transform duration-300 group-hover:scale-110 sm:size-10"
              />
              <h3 className="mt-4 font-display text-base leading-tight font-bold tracking-[-0.02em] text-fg group-hover:text-gold-bright">
                {c.nombre}
              </h3>
              <p className="mt-1.5 flex-1 text-xs leading-relaxed font-light text-fg/65">
                {c.blurb}
              </p>
            </Link>

            <a
              href={waLink(categoriaMessage(c.nombre))}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-4 inline-flex items-center gap-1.5 text-[0.6875rem] font-medium tracking-[0.12em] text-gold
                         uppercase transition-colors hover:text-gold-bright"
            >
              <WhatsAppIcon className="size-3.5" />
              Consultar
              <span className="sr-only">por {c.nombre}, en WhatsApp</span>
            </a>
          </div>
        </Reveal>
      ))}
    </ul>
  );
}
