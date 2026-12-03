import { notFound } from "next/navigation";
import { Categorias } from "@/components/Categorias";
import { Contacto } from "@/components/Contacto";
import { Hero } from "@/components/Hero";
import { NuestraTienda } from "@/components/NuestraTienda";
import { Visitanos } from "@/components/Visitanos";
import { esIdioma } from "@/content/i18n";

/**
 * El orden es el del boceto que mandó la tienda: las dos fotos del local, las
 * categorías, dónde estamos con el mapa, y el contacto al final.
 *
 * El menú al costado y el pie están en `app/[lang]/layout.tsx`, porque
 * acompañan también a las páginas de categoría.
 *
 * Lo único que no está dibujado es `NuestraTienda`, el bloque de texto corrido.
 * Se queda porque es lo que hace que Google encuentre el local: la tienda
 * quiere aparecer en la búsqueda, y la búsqueda se alimenta de palabras.
 */
/**
 * Ruta bloqueante, sin shell instantáneo.
 *
 * Esta página lee `params` para saber el idioma, y con `cacheComponents`
 * Next avisa que eso impide el shell instantáneo. Acá no hace falta: las
 * rutas se generan todas en el build, así que no hay nada que esperar.
 */
export const instant = false;

export default async function Home({ params }: { params: Promise<{ lang: string }> }) {
  const { lang } = await params;
  if (!esIdioma(lang)) notFound();

  return (
    <main>
      <Hero lang={lang} />
      <Categorias lang={lang} />
      <NuestraTienda lang={lang} />
      <Visitanos lang={lang} />
      <Contacto lang={lang} />
    </main>
  );
}
