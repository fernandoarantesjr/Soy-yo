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

/**
 * La dirección tal cual la tiene Google, con la "x" y todo.
 *
 * En Paraguay es común que un local no tenga número, y Google lo guarda como
 * `x`. Esa "x" no se muestra en pantalla — a un cliente le parecería un
 * error —, pero sí va en la consulta del mapa: es la cadena que Google
 * reconoce, y con ella el pin cae en el punto correcto en vez de en el centro
 * del barrio.
 */
const direccionGoogle = "x, Tomás R. Pereira, Encarnación 070117, Paraguay";
const consultaMapa = encodeURIComponent(direccionGoogle);

export const site = {
  name: "Soy Yo",

  /**
   * El WhatsApp de la tienda, en formato internacional: solo dígitos, sin "+"
   * ni espacios. Paraguay = 595 + el número sin el 0 inicial.
   *
   * 0975 135 357  →  595975135357
   */
  whatsapp: "595975135357",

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
   * La página de Facebook. En Paraguay se usa mucho, y la tienda pidió que
   * esté bien a la vista.
   *
   * Es la dirección canónica: el link que mandó la tienda
   * (`profile.php?id=…` con parámetros de compartir) redirige acá, así que
   * usar esta ahorra un salto y se lee mejor.
   *
   * Si alguna vez queda vacío, el botón desaparece solo de todo el sitio.
   */
  facebook: "https://www.facebook.com/people/Soy-Yo/61593549574432/",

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
    street: "Tomás R. Pereira",
    postalCode: "070117",
    city: "Encarnación",
    region: "Itapúa",
    country: "Paraguay",
  },

  /** La dirección como la tiene Google. Ver el comentario de arriba. */
  mapsQuery: direccionGoogle,

  /**
   * Links de Google Maps.
   * ⚠️ PENDIENTE: si la tienda tiene ficha en Google Business, pegar acá su link
   * (Compartir → Copiar vínculo, y "Insertar un mapa" para el embed).
   * Con la ficha propia el mapa muestra el pin exacto; con la dirección sola,
   * Google centra el barrio pero no marca el local.
   */
  mapsUrl: `https://www.google.com/maps/search/?api=1&query=${consultaMapa}`,
  mapsEmbedUrl: `https://www.google.com/maps?q=${consultaMapa}&hl=es&z=17&output=embed`,

} as const;
