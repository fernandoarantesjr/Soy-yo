/**
 * Configuración general del sitio.
 *
 * Acá vive lo que no cambia con el idioma: dirección, teléfono, links, horas en
 * número. Todo lo que es texto está en `content/i18n/`, uno por idioma.
 */

/**
 * El dominio, con dos fuentes y una red abajo.
 *
 * 1. `NEXT_PUBLIC_SITE_URL`, si alguien la setea. Manda sobre todo lo demás.
 * 2. El dominio de producción que Vercel pone sola, **solo en producción**.
 *    Así el sitio se configura sin que nadie tenga que acordarse de nada, y
 *    los deploys de preview siguen cerrados a los buscadores.
 * 3. `localhost`, para desarrollo. Con esto `app/robots.ts` bloquea todo.
 *
 * Detalle que no se ve: `VERCEL_PROJECT_PRODUCTION_URL` no lleva el prefijo
 * `NEXT_PUBLIC_`, así que en el bundle del navegador queda `undefined` y `url`
 * cae en localhost. No molesta porque `site.url` se lee solo del lado del
 * servidor — metadata, sitemap, robots y hreflang. Si algún día hace falta en
 * el navegador, hay que pasar a `NEXT_PUBLIC_SITE_URL` de verdad.
 */
const dominioExplicito = process.env.NEXT_PUBLIC_SITE_URL;
const dominioDeVercel =
  process.env.VERCEL_ENV === "production" && process.env.VERCEL_PROJECT_PRODUCTION_URL
    ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
    : undefined;

const dominio = (dominioExplicito ?? dominioDeVercel ?? "http://localhost:3177").replace(
  /\/+$/,
  "",
);

export const site = {
  name: "Soy Yo",

  /**
   * ⚠️ PENDIENTE: reemplazar por el número real de WhatsApp.
   * Formato internacional, solo dígitos, sin "+" ni espacios.
   * Paraguay = 595 + número sin el 0 inicial.
   * Ejemplo: 0983 123 456  →  "595983123456"
   */
  whatsapp: "595000000000",

  /**
   * El dominio del sitio, sin barra al final.
   *
   * Se setea en Vercel como `NEXT_PUBLIC_SITE_URL`. **Hace falta**: de acá
   * salen el canonical, los `hreflang` de las cuatro versiones de cada página,
   * el sitemap y la imagen de vista previa. Con el dominio equivocado, el sitio
   * entero se publica apuntando a otro lado.
   *
   * Sin la variable queda `localhost`, que es lo correcto para desarrollo — y
   * `app/robots.ts` bloquea la indexación mientras eso pase, así nunca se
   * publica un sitio que dice ser otro dominio.
   *
   * Es una variable de build: cambiarla en Vercel pide un redeploy.
   */
  url: dominio,

  /** Si hay dominio configurado. `app/robots.ts` decide con esto. */
  publicado: Boolean(dominioExplicito || dominioDeVercel),

  instagram: "https://www.instagram.com/soyyopy/",
  instagramHandle: "@soyyopy",

  /**
   * ⚠️ PENDIENTE: pegar acá el link de la página de Facebook de la tienda.
   * Mientras quede vacío, el botón de Facebook no aparece en ninguna parte
   * del sitio — es a propósito: mejor un canal de menos que un link roto.
   */
  facebook: "",

  /**
   * Lo que abre la página: la fachada y el interior del local.
   *
   * El interior es un video corto, en loop y sin sonido — lo mandó la tienda.
   * Si algún día no se quiere video, basta poner `interiorVideo` en `null` y
   * queda la foto. Si falta cualquiera de los dos, en su lugar aparece un
   * marcador visible, a propósito.
   */
  fotosTienda: {
    fachada: "/img/fachada.webp" as string | null,
    interior: "/img/tienda.webp" as string | null,
    interiorVideo: "/video/tienda.mp4" as string | null,
    interiorPoster: "/video/tienda-poster.webp" as string | null,
  },

  address: {
    street: "Av. Tomás R. Pereira casi Mcal. Estigarribia",
    city: "Encarnación",
    region: "Itapúa",
    country: "Paraguay",
  },

  /**
   * Links de Google Maps.
   * ⚠️ PENDIENTE: si la tienda tiene ficha en Google Business, pegar acá su link
   * (Compartir → Copiar vínculo, y "Insertar un mapa" para el embed).
   * Con la ficha propia el mapa muestra el pin exacto; con la dirección sola,
   * Google centra el barrio pero no marca el local.
   */
  mapsUrl:
    "https://www.google.com/maps/search/?api=1&query=Av.+Tom%C3%A1s+R.+Pereira+casi+Mcal.+Estigarribia%2C+Encarnaci%C3%B3n%2C+Paraguay",
  mapsEmbedUrl:
    "https://www.google.com/maps?q=Av.+Tom%C3%A1s+R.+Pereira+casi+Mcal.+Estigarribia,+Encarnaci%C3%B3n,+Paraguay&hl=es&z=16&output=embed",

  /**
   * Las horas, en número. El nombre del día sale del diccionario del idioma,
   * por la clave `dia` — `09:00 – 13:00` se lee igual en los cuatro.
   * `morning: null` significa cerrado.
   */
  hours: [
    { dia: "semana", morning: "09:00 – 13:00", afternoon: "15:00 – 19:00" },
    { dia: "sabado", morning: "09:00 – 13:00", afternoon: "15:00 – 19:00" },
    { dia: "domingo", morning: null, afternoon: null },
  ] as const,
} as const;

export type DiaHorario = (typeof site.hours)[number]["dia"];
