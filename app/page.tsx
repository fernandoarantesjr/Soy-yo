import { CanalesCatalogo } from "@/components/CanalesCatalogo";
import { Categorias } from "@/components/Categorias";
import { Cierre } from "@/components/Cierre";
import { Contacto } from "@/components/Contacto";
import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import { Hero } from "@/components/Hero";
import { Marquee } from "@/components/Marquee";
import { NuestraTienda } from "@/components/NuestraTienda";
import { Visitanos } from "@/components/Visitanos";
import { WhatsAppFab } from "@/components/WhatsAppFab";

/**
 * El orden es el del boceto que mandó la tienda: las dos fotos del local, el
 * menú al costado con la fila de categorías, dónde estamos con el mapa, y el
 * contacto al final.
 */
export default function Home() {
  return (
    <>
      <Header />
      <main>
        <Hero />
        <Marquee />
        <Categorias />
        <NuestraTienda />
        <Visitanos />
        <section className="px-5 pb-20 sm:px-8 sm:pb-24">
          <div className="mx-auto max-w-7xl">
            <CanalesCatalogo />
          </div>
        </section>
        <Contacto />
        <Cierre />
      </main>
      <Footer />
      <WhatsAppFab />
    </>
  );
}
