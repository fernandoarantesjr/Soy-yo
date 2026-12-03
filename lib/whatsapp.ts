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

/**
 * Consulta por una categoría.
 *
 * Es el "CONSULTAR" de cada categoría: quien escribe llega diciendo qué estaba
 * mirando, y la tienda responde con lo que hay hoy. Sin precio y sin pieza
 * adentro — eso es justamente lo que la tienda no quiere mantener en el sitio.
 *
 * Va con "consultar por" y no con "me interesan las", porque los nombres mezclan
 * plural ("Gorras") y singular ("Cerámica") y así no hay que conjugar nada.
 */
export function categoriaMessage(nombre: string) {
  return `¡Hola ${site.name}! 👋 Vi la web y quería consultar por ${nombre}. ¿Qué tenés disponible?`;
}

