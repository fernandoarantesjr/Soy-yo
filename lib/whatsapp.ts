import { fmt, getDiccionario, type Idioma } from "@/content/i18n";
import { site } from "@/content/site";

/** Arma el link de WhatsApp con el mensaje ya escrito. */
export function waLink(message: string) {
  return `https://wa.me/${site.whatsapp}?text=${encodeURIComponent(message)}`;
}

/**
 * Mensaje de los botones de contacto, en el idioma que está mirando la persona.
 *
 * Va en su idioma a propósito: además de sonar natural, le avisa a la tienda en
 * qué lengua habla quien escribe, antes de la primera respuesta.
 */
export function generalMessage(lang: Idioma) {
  return fmt(getDiccionario(lang).whatsapp.general, { tienda: site.name });
}

/**
 * Consulta por una categoría.
 *
 * Es el "Consultar" de cada categoría: quien escribe llega diciendo qué estaba
 * mirando, y la tienda responde con lo que hay hoy. Sin precio y sin pieza
 * adentro — eso es justamente lo que la tienda no quiere mantener en el sitio.
 */
export function categoriaMessage(lang: Idioma, categoria: string) {
  return fmt(getDiccionario(lang).whatsapp.categoria, {
    tienda: site.name,
    categoria,
  });
}
