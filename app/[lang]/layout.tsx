import type { Metadata, Viewport } from "next";
import { Archivo, Inter } from "next/font/google";
import { notFound } from "next/navigation";
import { Footer } from "@/components/Footer";
import { Sidebar } from "@/components/Sidebar";
import { esIdioma, getDiccionario, IDIOMAS } from "@/content/i18n";
import { site } from "@/content/site";
import { alternatesDeRuta } from "@/lib/hreflang";
import "../globals.css";

/**
 * El layout raíz vive adentro de `[lang]` a propósito.
 *
 * Next lo permite, y es lo único que deja que `<html lang>` cambie por idioma.
 * Con un `app/layout.tsx` fijo, las cuatro versiones saldrían declaradas en
 * español y los lectores de pantalla las leerían con acento equivocado.
 */

/**
 * Duas fontes e nada mais.
 * Archivo carrega os títulos no peso mais pesado que tem; Inter carrega o resto
 * no mais leve que ainda se lê. O contraste entre as duas é o desenho da página.
 */
const display = Archivo({
  variable: "--font-display",
  subsets: ["latin"],
  display: "swap",
});

const sans = Inter({
  variable: "--font-sans",
  subsets: ["latin"],
  display: "swap",
});

type Props = { params: Promise<{ lang: string }> };

/**
 * Ruta bloqueante, sin shell instantáneo.
 *
 * El layout lee `params` para saber el idioma — lo necesita para el
 * `<html lang>`, que no se puede diferir. Las cuatro versiones se generan
 * en el build, así que no hay nada que esperar.
 */
export const instant = false;

export function generateStaticParams() {
  return IDIOMAS.map((lang) => ({ lang }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { lang } = await params;
  if (!esIdioma(lang)) return {};
  const dic = getDiccionario(lang);

  return {
    metadataBase: new URL(site.url),
    title: {
      default: dic.meta.titulo,
      template: `%s · ${site.name}`,
    },
    description: dic.meta.descripcion,
    keywords: dic.meta.keywords,
    alternates: {
      canonical: `${site.url}/${lang}`,
      languages: alternatesDeRuta(""),
    },
    openGraph: {
      type: "website",
      locale: dic.ogLocale,
      siteName: site.name,
      url: `${site.url}/${lang}`,
      title: dic.meta.titulo,
      description: dic.meta.descripcion,
      images: [{ url: "/og.jpg", width: 1200, height: 630, alt: site.name }],
    },
    twitter: {
      card: "summary_large_image",
      title: dic.meta.titulo,
      description: dic.meta.descripcion,
      images: ["/og.jpg"],
    },
    robots: { index: true, follow: true },
  };
}

export const viewport: Viewport = {
  // A cor da barra do navegador segue o tema escuro, que é o padrão
  themeColor: "#0a0907",
};

/**
 * Roda antes de qualquer pintura, ainda no <head>, de forma síncrona.
 * Sem isso a página apareceria escura por um quadro e só então viraria clara
 * para quem já escolheu o claro — o "flash" clássico.
 *
 * Note que não há leitura de prefers-color-scheme: escuro é o padrão para todo
 * mundo, e o claro só entra por escolha explícita.
 */
const themeScript = `
try {
  if (localStorage.getItem("soyyo-theme") === "light") {
    document.documentElement.dataset.theme = "light";
  }
} catch (e) {}
`;

/** Datos estructurados: ayudan a que la tienda aparezca en la búsqueda local de Google. */
function datosEstructurados(descripcion: string) {
  return {
    "@context": "https://schema.org",
    "@type": "Store",
    name: site.name,
    description: descripcion,
    image: `${site.url}/og.jpg`,
    url: site.url,
    telephone: `+${site.whatsapp}`,
    address: {
      "@type": "PostalAddress",
      streetAddress: site.address.street,
      postalCode: site.address.postalCode,
      addressLocality: site.address.city,
      addressRegion: site.address.region,
      addressCountry: "PY",
    },
    // El de Facebook entra solo cuando haya link cargado en content/site.ts.
    sameAs: [site.instagram, site.facebook].filter(Boolean),
    hasMap: site.mapsUrl,
    currenciesAccepted: "PYG",
    /*
      Sin `openingHoursSpecification` a propósito.
      La tienda cambia de horario con la temporada y con los eventos de la
      ciudad. Un horario fijo acá sale publicado en la búsqueda de Google, y
      un horario equivocado ahí es peor que ninguno: manda gente a una puerta
      cerrada. Cuando exista la ficha de Google Business, el horario va ahí,
      que es donde la tienda puede cambiarlo el mismo día.
    */
  };
}

export default async function RootLayout({
  children,
  params,
}: {
  children: React.ReactNode;
  params: Promise<{ lang: string }>;
}) {
  const { lang } = await params;
  if (!esIdioma(lang)) notFound();
  const dic = getDiccionario(lang);

  return (
    <html
      lang={dic.htmlLang}
      data-theme="dark"
      data-scroll-behavior="smooth"
      className={`${display.variable} ${sans.variable} h-full antialiased`}
      suppressHydrationWarning
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
      </head>
      <body className="bg-bg text-fg min-h-full">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(datosEstructurados(dic.meta.descripcion)),
          }}
        />
        {/*
          El menú al costado vive acá y no adentro de cada página: es una
          columna que acompaña todo el sitio, como en el boceto de la tienda.
          El `pl` del contenido es el ancho de esa columna.
        */}
        <Sidebar lang={lang} />
        <div className="lg:pl-56">
          {children}
          <Footer lang={lang} />
        </div>
      </body>
    </html>
  );
}
