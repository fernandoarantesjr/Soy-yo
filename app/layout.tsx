import type { Metadata, Viewport } from "next";
import { Archivo, Inter } from "next/font/google";
import { Footer } from "@/components/Footer";
import { Sidebar } from "@/components/Sidebar";
import { site } from "@/content/site";
import "./globals.css";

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

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  alternates: { canonical: "/" },
  title: {
    default: `${site.name} · Remeras y suvenires paraguayos en Encarnación`,
    template: `%s · ${site.name}`,
  },
  description: site.description,
  keywords: [
    "remeras paraguayas",
    "suvenires Paraguay",
    "recuerdos Encarnación",
    "remeras Encarnación",
    "artesanía paraguaya",
    "regalos Paraguay",
  ],
  openGraph: {
    type: "website",
    locale: "es_PY",
    siteName: site.name,
    title: `${site.name} · ${site.claim}`,
    description: site.description,
    images: [{ url: "/og.jpg", width: 1200, height: 630, alt: `${site.name} — ${site.claim}` }],
  },
  twitter: {
    card: "summary_large_image",
    title: `${site.name} · ${site.claim}`,
    description: site.description,
    images: ["/og.jpg"],
  },
  robots: { index: true, follow: true },
};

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
const jsonLd = {
  "@context": "https://schema.org",
  "@type": "Store",
  name: site.name,
  description: site.description,
  image: `${site.url}/og.jpg`,
  url: site.url,
  telephone: `+${site.whatsapp}`,
  address: {
    "@type": "PostalAddress",
    streetAddress: site.address.street,
    addressLocality: site.address.city,
    addressRegion: site.address.region,
    addressCountry: "PY",
  },
  // El de Facebook entra solo cuando haya link cargado en content/site.ts.
  sameAs: [site.instagram, site.facebook].filter(Boolean),
  hasMap: site.mapsUrl,
  currenciesAccepted: "PYG",
  openingHoursSpecification: [
    {
      "@type": "OpeningHoursSpecification",
      dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"],
      opens: "09:00",
      closes: "13:00",
    },
    {
      "@type": "OpeningHoursSpecification",
      dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"],
      opens: "15:00",
      closes: "19:00",
    },
  ],
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="es"
      data-theme="dark"
      className={`${display.variable} ${sans.variable} h-full antialiased`}
      suppressHydrationWarning
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
      </head>
      <body className="bg-bg text-fg min-h-full">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        {/*
          El menú al costado vive acá y no adentro de cada página: es una
          columna que acompaña todo el sitio, como en el boceto de la tienda.
          El `pl` del contenido es el ancho de esa columna.
        */}
        <Sidebar />
        <div className="lg:pl-56">
          {children}
          <Footer />
        </div>
      </body>
    </html>
  );
}
