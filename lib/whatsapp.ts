import { site } from "@/content/site";

/** Arma el link de WhatsApp con el mensaje ya escrito. */
export function waLink(message: string) {
  return `https://wa.me/${site.whatsapp}?text=${encodeURIComponent(message)}`;
}

/** Mensaje de pedido de una pieza puntual de la vitrina. */
export function pieceMessage(pieceName: string) {
  return `¡Hola ${site.name}! 👋 Vi la web y me interesa: ${pieceName}. ¿Me pasás precio y disponibilidad?`;
}

/** Mensaje genérico, para los botones que no son de una pieza. */
export const generalMessage = `¡Hola ${site.name}! 👋 Vi la web y quería hacer una consulta.`;

