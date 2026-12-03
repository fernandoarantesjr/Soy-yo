import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { CanalesCatalogo } from "@/components/CanalesCatalogo";
import { Footer } from "@/components/Footer";
import { Galeria } from "@/components/Galeria";
import { Header } from "@/components/Header";
import { ArrowIcon } from "@/components/icons";
import { IconoDeCategoria } from "@/components/iconsCategorias";
import { MenuCategorias } from "@/components/MenuCategorias";
import { WhatsAppButton } from "@/components/WhatsAppButton";
import { WhatsAppFab } from "@/components/WhatsAppFab";
import { categoriaPorSlug, categoriasActivas, type Categoria } from "@/content/categorias";
import { site } from "@/content/site";
import { categoriaMessage } from "@/lib/whatsapp";

type Props = { params: Promise<{ slug: string }> };

/**
 * Cada categoría es una página de verdad, con su URL.
 *
 * Antes esto era un diálogo: se abría arriba de la portada y no tenía
 * dirección propia, así que Google nunca veía lo que había adentro. Con una
 * ruta por categoría, cada una puede aparecer en la búsqueda por su nombre.
 */

/**
 * Solo las categorías activas se generan en el build. Cualquier otro slug cae
 * en el `notFound()` de más abajo.
 *
 * (No se puede usar `dynamicParams = false` acá: Next lo rechaza cuando está
 * activado `cacheComponents` en next.config.ts.)
 */
export function generateStaticParams() {
  return categoriasActivas().map((c) => ({ slug: c.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const categoria = categoriaPorSlug(slug);
  if (!categoria) return {};

  const url = `${site.url}/categoria/${categoria.slug}`;
  // `title` pasa por el template del layout, que ya agrega "· Soy Yo".
  // El de Open Graph no, así que ahí va el nombre escrito a mano.
  const title = `${categoria.titulo} · ${site.name}`;

  return {
    title: categoria.titulo,
    description: categoria.descripcion,
    alternates: { canonical: url },
    openGraph: {
      type: "website",
      url,
      title,
      description: categoria.descripcion,
      siteName: site.name,
      locale: "es_PY",
    },
  };
}

export default async function CategoriaPage({ params }: Props) {
  const { slug } = await params;
  const categoria = categoriaPorSlug(slug);
  if (!categoria) notFound();

  const otras = categoriasActivas().filter((c) => c.slug !== categoria.slug);

  return (
    <>
      <Header />
      <main className="px-5 pt-28 pb-20 sm:px-8 sm:pt-32 sm:pb-28">
        <div className="mx-auto grid max-w-7xl gap-10 lg:grid-cols-[180px_1fr] lg:gap-14">
          <MenuCategorias activo={categoria.slug} />

          <div className="min-w-0 lg:border-l lg:border-line lg:pl-14">
            <nav aria-label="Migas de pan" className="text-xs text-fg/55">
              <Link href="/" className="transition-colors hover:text-gold">
                Inicio
              </Link>
              <span className="px-2 text-fg/35">/</span>
              <span className="text-fg/75">{categoria.nombre}</span>
            </nav>

            <div className="mt-5 flex items-start gap-4">
              <IconoDeCategoria
                icono={categoria.icono}
                className="mt-1 hidden size-10 shrink-0 text-gold sm:block"
              />
              <div>
                <h1 className="font-display text-[clamp(1.9rem,5vw,3.25rem)] leading-[0.95] font-light tracking-[-0.04em] text-fg">
                  {categoria.titulo}
                </h1>
                <p className="mt-4 max-w-2xl text-base leading-relaxed font-light text-fg/70">
                  {categoria.descripcion}
                </p>
              </div>
            </div>

            <div className="mt-10">
              {categoria.fotos.length > 0 ? (
                <Galeria fotos={categoria.fotos} nombre={categoria.nombre} />
              ) : (
                <SinFotos categoria={categoria} />
              )}
            </div>

            <div className="mt-8 max-w-md">
              <WhatsAppButton
                message={categoriaMessage(categoria.nombre)}
                className="w-full"
                srLabel="Abre WhatsApp en una pestaña nueva"
              >
                Consultar por {categoria.nombre}
              </WhatsAppButton>
              <p className="mt-3 text-center text-xs leading-relaxed text-fg/55">
                Se abre WhatsApp con el mensaje ya escrito.
              </p>
            </div>

            <CanalesCatalogo className="mt-12" />

            {otras.length ? (
              <div className="mt-14 border-t border-line pt-8">
                <span className="eyebrow block text-fg/60">Seguí mirando</span>
                <ul className="mt-4 flex flex-wrap gap-2.5">
                  {otras.map((c) => (
                    <li key={c.slug}>
                      <Link
                        href={`/categoria/${c.slug}`}
                        className="group inline-flex items-center gap-2 rounded-full border border-line px-4 py-2.5
                                   text-sm text-fg/75 transition-colors hover:border-gold/55 hover:bg-gold/10 hover:text-gold-bright"
                      >
                        {c.nombre}
                        <ArrowIcon className="size-3.5 transition-transform group-hover:translate-x-0.5" />
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ) : null}
          </div>
        </div>
      </main>
      <Footer />
      <WhatsAppFab />
    </>
  );
}

/**
 * Categoría sin fotos cargadas todavía.
 *
 * No es una página vacía: tiene el pictograma, dice con todas las letras que
 * las fotos están en las redes, e invita a escribir. Es lo mismo que hace la
 * referencia que eligió la tienda con su botón CONSULTAR — y vale mucho más
 * que esconder la categoría, porque la dirección existe y Google la encuentra.
 */
function SinFotos({ categoria }: { categoria: Categoria }) {
  return (
    <div className="flex flex-col items-center rounded-2xl border border-dashed border-gold/35 bg-bg-soft px-6 py-14 text-center">
      <IconoDeCategoria icono={categoria.icono} className="size-14 text-gold/80" />
      <p className="mt-6 max-w-sm text-base leading-relaxed font-light text-fg/70">
        Todavía no subimos fotos de {categoria.nombre.toLowerCase()} a la web, pero
        sí las tenemos en la tienda.
      </p>
      <p className="mt-2 max-w-sm text-sm leading-relaxed font-light text-fg/55">
        Escribinos y te mandamos fotos de lo que hay hoy, o mirá nuestras redes.
      </p>
    </div>
  );
}
