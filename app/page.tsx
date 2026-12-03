import { Categorias } from "@/components/Categorias";
import { Contacto } from "@/components/Contacto";
import { Hero } from "@/components/Hero";
import { NuestraTienda } from "@/components/NuestraTienda";
import { Visitanos } from "@/components/Visitanos";

/**
 * El orden es el del boceto que mandó la tienda: las dos fotos del local, las
 * categorías, dónde estamos con el mapa, y el contacto al final.
 *
 * El menú al costado y el pie están en `app/layout.tsx`, porque acompañan
 * también a las páginas de categoría.
 *
 * Lo único que no está dibujado es `NuestraTienda`, el bloque de texto corrido.
 * Se queda porque es lo que hace que Google encuentre el local: la tienda
 * quiere aparecer en la búsqueda, y la búsqueda se alimenta de palabras.
 */
export default function Home() {
  return (
    <main>
      <Hero />
      <Categorias />
      <NuestraTienda />
      <Visitanos />
      <Contacto />
    </main>
  );
}
