/**
 * Configuración general del sitio.
 * Todo lo que cambia con el tiempo (teléfono, horarios, dirección) vive acá.
 */

export const site = {
  name: "Soy Yo",
  tagline: "Recuerdos que nos representan",
  claim: "La esencia de Paraguay en cada detalle",
  description:
    "Remeras, suvenires y recuerdos hechos en Paraguay. Tienda en Encarnación, Itapúa.",

  /**
   * ⚠️ PENDIENTE: reemplazar por el número real de WhatsApp.
   * Formato internacional, solo dígitos, sin "+" ni espacios.
   * Paraguay = 595 + número sin el 0 inicial.
   * Ejemplo: 0983 123 456  →  "595983123456"
   */
  whatsapp: "595000000000",

  /**
   * Dominio final del sitio, sin barra al final.
   * ⚠️ PENDIENTE: poner el dominio real. Sirve para los links de vista previa
   * (el cuadrito que aparece al compartir la web por WhatsApp) y para Google.
   * En Vercel se puede setear la variable NEXT_PUBLIC_SITE_URL y listo.
   */
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "https://soyyo.com.py",

  instagram: "https://www.instagram.com/soyyopy/",
  instagramHandle: "@soyyopy",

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

  hours: [
    { days: "Lunes a viernes", morning: "09:00 – 13:00", afternoon: "15:00 – 19:00" },
    { days: "Sábado", morning: "09:00 – 13:00", afternoon: "15:00 – 19:00" },
    { days: "Domingo", morning: "Cerrado", afternoon: null },
  ],

  /** Resumen corto de horario, para el header y el hero. */
  /**
   * ⚠️ OS PREÇOS ESTÃO NO CÓDIGO MAS NÃO APARECEM NA TELA.
   *
   * Os valores vieram dos nomes das pastas do Drive da loja e têm cara de
   * preço de CUSTO, não de venda: 275.600 e 112.500 não são números de
   * etiqueta. Publicar custo como se fosse venda seria um estrago.
   * Confirmar com a loja e só então virar isto para `true`.
   *
   * O `as boolean` é de propósito: sem ele o `as const` do objeto congelaria
   * o tipo em `false` e o TypeScript trataria o preço como código morto.
   */
  mostrarPrecios: false as boolean,

  hoursShort: "Lun a sáb · 09–13 / 15–19",
} as const;
