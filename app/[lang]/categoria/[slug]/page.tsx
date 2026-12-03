import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { CanalesCatalogo } from "@/components/CanalesCatalogo";
import { Galeria } from "@/components/Galeria";
import { ArrowIcon } from "@/components/icons";
import { IconoDeCategoria } from "@/components/iconsCategorias";
import { WhatsAppButton } from "@/components/WhatsAppButton";
import {
  categoriaPorSlug,
  categoriasActivas,
  type Categoria,
} from "@/content/categorias";
import { esIdioma, fmt, getDiccionario, IDIOMAS, type Idioma } from "@/content/i18n";
import { site } from "@/content/site";
import { alternatesDeRuta } from "@/lib/hreflang";
import { categoriaMessage } from "@/lib/whatsapp";

type Props = { params: Promise<{ lang: string; slug: string }> };

/**
 * Cada categoría es una página de verdad, con su URL, en cada idioma.
 *
 * Antes esto era un diálogo: se abría arriba de la portada y no tenía
 * dirección propia, así que Google nunca veía lo que había adentro. Con una
 * ruta por categoría y por idioma, cada una puede aparecer en la búsqueda por
 * su nombre, en la lengua de quien busca.
 *
 * El menú al costado y el pie vienen de `app/[lang]/layout.tsx`.
 */

/**
 * Ruta bloqueante, sin shell instantáneo.
 *
 * Esta página lee `params` para saber el idioma, y con `cacheComponents`
 * Next avisa que eso impide el shell instantáneo. Acá no hace falta: las
 * rutas se generan todas en el build, así que no hay nada que esperar.
 */
export const instant = false;

/** Cuatro idiomas por ocho categorías: 32 páginas, todas estáticas. */
export function generateStaticParams() {
  return IDIOMAS.flatMap((lang) =>
    categoriasActivas().map((c) => ({ lang, slug: c.slug })),
  );
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { lang, slug } = await params;
  if (!esIdioma(lang)) return {};
  const categoria = categoriaPorSlug(slug);
  if (!categoria) return {};

  const texto = getDiccionario(lang).categoriasTexto[categoria.slug];
  const ruta = `/categoria/${categoria.slug}`;
  const url = `${site.url}/${lang}${ruta}`;

  return {
    // `title` pasa por el template del layout, que ya agrega "· Soy Yo".
    // El de Open Graph no, así que ahí va el nombre escrito a mano.
    title: texto.titulo,
    description: texto.descripcion,
    alternates: {
      canonical: url,
      languages: alternatesDeRuta(ruta),
    },
    openGraph: {
      type: "website",
      url,
      title: `${texto.titulo} · ${site.name}`,
      description: texto.descripcion,
      siteName: site.name,
      locale: getDiccionario(lang).ogLocale,
    },
  };
}

export default async function CategoriaPage({ params }: Props) {
  const { lang, slug } = await params;
  if (!esIdioma(lang)) notFound();
  const categoria = categoriaPorSlug(slug);
  if (!categoria) notFound();

  const dic = getDiccionario(lang);
  const texto = dic.categoriasTexto[categoria.slug];
  const otras = categoriasActivas().filter((c) => c.slug !== categoria.slug);

  return (
    <main className="px-5 pt-24 pb-20 sm:px-8 sm:pb-24 lg:pt-28">
      <div className="mx-auto max-w-4xl">
        <nav aria-label={dic.categoria.migas} className="text-xs text-fg/55">
          <Link href={`/${lang}`} className="transition-colors hover:text-gold">
            {dic.nav.inicio}
          </Link>
          <span className="px-2 text-fg/35">/</span>
          <span className="text-fg/75">{texto.nombre}</span>
        </nav>

        <div className="mt-5 flex items-start gap-4">
          <IconoDeCategoria
            icono={categoria.icono}
            className="mt-1 hidden size-10 shrink-0 text-gold sm:block"
          />
          <div>
            <h1 className="font-display text-[clamp(1.9rem,5vw,3.25rem)] leading-[0.95] font-light tracking-[-0.04em] text-fg">
              {texto.titulo}
            </h1>
            <p className="mt-4 max-w-2xl text-base leading-relaxed font-light text-fg/70">
              {texto.descripcion}
            </p>
          </div>
        </div>

        <div className="mt-10">
          {categoria.fotos.length > 0 ? (
            <Galeria fotos={categoria.fotos} nombre={texto.nombre} lang={lang} />
          ) : (
            <SinFotos categoria={categoria} lang={lang} nombre={texto.nombre} />
          )}
        </div>

        <div className="mt-8 max-w-md">
          <WhatsAppButton
            message={categoriaMessage(lang, texto.nombre)}
            className="w-full"
            srLabel={dic.comun.abreWhatsApp}
          >
            {fmt(dic.categoria.consultarPor, { categoria: texto.nombre })}
          </WhatsAppButton>
          <p className="mt-3 text-center text-xs leading-relaxed text-fg/55">
            {dic.categoria.seAbreWhatsApp}
          </p>
        </div>

        <CanalesCatalogo lang={lang} className="mt-12" />

        {otras.length ? (
          <div className="mt-14 border-t border-line pt-8">
            <span className="eyebrow block text-fg/60">{dic.categoria.seguiMirando}</span>
            <ul className="mt-4 flex flex-wrap gap-2.5">
              {otras.map((c) => (
                <li key={c.slug}>
                  <Link
                    href={`/${lang}/categoria/${c.slug}`}
                    className="group inline-flex items-center gap-2 rounded-full border border-line px-4 py-2.5
                               text-sm text-fg/75 transition-colors hover:border-gold/55 hover:bg-gold/10 hover:text-gold-bright"
                  >
                    {dic.categoriasTexto[c.slug].nombre}
                    <ArrowIcon className="size-3.5 transition-transform group-hover:translate-x-0.5" />
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        ) : null}
      </div>
    </main>
  );
}

/**
 * Categoría sin fotos cargadas todavía.
 *
 * No es una página vacía: tiene el pictograma, dice con todas las letras que
 * las fotos están en las redes, e invita a escribir. Vale mucho más que
 * esconder la categoría, porque la dirección existe y Google la encuentra.
 */
function SinFotos({
  categoria,
  lang,
  nombre,
}: {
  categoria: Categoria;
  lang: Idioma;
  nombre: string;
}) {
  const dic = getDiccionario(lang);

  return (
    <div className="flex flex-col items-center rounded-2xl border border-dashed border-gold/35 bg-bg-soft px-6 py-14 text-center">
      <IconoDeCategoria icono={categoria.icono} className="size-14 text-gold/80" />
      <p className="mt-6 max-w-sm text-base leading-relaxed font-light text-fg/70">
        {fmt(dic.categoria.sinFotos1, { categoria: nombre.toLowerCase() })}
      </p>
      <p className="mt-2 max-w-sm text-sm leading-relaxed font-light text-fg/55">
        {dic.categoria.sinFotos2}
      </p>
    </div>
  );
}
