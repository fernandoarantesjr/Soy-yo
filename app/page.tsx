import { Header } from "@/components/Header";
import { Hero } from "@/components/Hero";
import { Marquee } from "@/components/Marquee";
import { Vitrina } from "@/components/Vitrina";
import { Visitanos } from "@/components/Visitanos";
import { Cierre } from "@/components/Cierre";
import { Footer } from "@/components/Footer";
import { WhatsAppFab } from "@/components/WhatsAppFab";

export default function Home() {
  return (
    <>
      <Header />
      <main>
        <Hero />
        <Marquee />
        <Vitrina />
        <Visitanos />
        <Cierre />
      </main>
      <Footer />
      <WhatsAppFab />
    </>
  );
}
