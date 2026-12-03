import { Categorias } from "@/components/Categorias";
import { Contacto } from "@/components/Contacto";
import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import { Hero } from "@/components/Hero";
import { NuestraTienda } from "@/components/NuestraTienda";
import { Visitanos } from "@/components/Visitanos";
import { WhatsAppFab } from "@/components/WhatsAppFab";

/**
 * El orden es el del boceto que mandó la tienda, y nada más que eso: las dos
 * fotos del local, el menú al costado con la fila de categorías, dónde estamos
 * con el mapa, y el contacto al final.
 *
 * Lo único que no está dibujado es `NuestraTienda`, el bloque de texto corrido.
 * Se queda porque es lo que hace que Google encuentre el local: la tienda
 * quiere aparecer en la búsqueda, y la búsqueda se alimenta de palabras.
 */
export default function Home() {
  return (
    <>
      <Header />
      <main>
        <Hero />
        <Categorias />
        <NuestraTienda />
        <Visitanos />
        <Contacto />
      </main>
      <Footer />
      <WhatsAppFab />
    </>
  );
}
