import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { CanalesCatalogo } from "@/components/CanalesCatalogo";
import { Footer } from "@/components/Footer";
import { Galeria } from "@/components/Galeria";
import { Header } from "@/components/Header";
import { ArrowIcon } from "@/components/icons";
import { WhatsAppFab } from "@/components/WhatsAppFab";
import { categoriaPorSlug, categoriasActivas } from "@/content/categorias";
import { site } from "@/content/site";

type Props = { params: Promise<{ slug: string }> };

/**
 * Cada categoría es una página de verdad, con su URL.
 *
 * Antes esto era un diálogo: se abría arriba de la portada y no tenía
 * dirección propia, así que Google nunca veía lo que había adentro. Con una
 * ruta por categoría, cada una puede aparecer en la búsqueda por su nombre.
 */

/**
 * Solo las categorías con foto se generan en el build. Cualquier otro slug
 * cae en el `notFound()` de más abajo.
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
        <div className="mx-auto max-w-5xl">
          <nav aria-label="Migas de pan" className="text-xs text-fg/55">
            <Link href="/" className="transition-colors hover:text-gold">
              Inicio
            </Link>
            <span className="px-2 text-fg/35">/</span>
            <span className="text-fg/75">{categoria.nombre}</span>
          </nav>

          <h1 className="mt-5 font-display text-[clamp(2rem,5.5vw,3.5rem)] leading-[0.95] font-light tracking-[-0.04em] text-fg">
            {categoria.titulo}
          </h1>
          <p className="mt-4 max-w-2xl text-base leading-relaxed font-light text-fg/70">
            {categoria.descripcion}
          </p>

          <div className="mt-10">
            <Galeria fotos={categoria.fotos} nombre={categoria.nombre} />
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
      </main>
      <Footer />
      <WhatsAppFab />
    </>
  );
}
