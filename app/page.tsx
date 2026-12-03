import { CanalesCatalogo } from "@/components/CanalesCatalogo";
import { CategoriaGrid } from "@/components/CategoriaGrid";
import { Cierre } from "@/components/Cierre";
import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import { Hero } from "@/components/Hero";
import { Marquee } from "@/components/Marquee";
import { Visitanos } from "@/components/Visitanos";
import { WhatsAppFab } from "@/components/WhatsAppFab";

export default function Home() {
  return (
    <>
      <Header />
      <main>
        <Hero />
        <Marquee />
        <CategoriaGrid />
        <Visitanos />
        <section className="px-5 pb-20 sm:px-8 sm:pb-28">
          <div className="mx-auto max-w-7xl">
            <CanalesCatalogo />
          </div>
        </section>
        <Cierre />
      </main>
      <Footer />
      <WhatsAppFab />
    </>
  );
}
