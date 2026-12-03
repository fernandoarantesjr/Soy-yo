import { site } from "@/content/site";

/** Arma el link de WhatsApp con el mensaje ya escrito. */
export function waLink(message: string) {
  return `https://wa.me/${site.whatsapp}?text=${encodeURIComponent(message)}`;
}

/**
 * Mensaje de los botones de contacto.
 *
 * Antes había un segundo mensaje con el nombre de la pieza adentro. Salió
 * junto con la venta por pieza: el sitio ya no vende, muestra. Quien escribe
 * llega con una consulta abierta y la tienda responde con lo que hay hoy.
 */
export const generalMessage = `¡Hola ${site.name}! 👋 Vi la web y quería hacer una consulta.`;

