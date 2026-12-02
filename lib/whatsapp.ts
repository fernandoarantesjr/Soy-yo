import { site } from "@/content/site";

/** Arma el link de WhatsApp con el mensaje ya escrito. */
export function waLink(message: string) {
  return `https://wa.me/${site.whatsapp}?text=${encodeURIComponent(message)}`;
}

/**
 * Mensaje de pedido de una pieza.
 * Cuando la persona eligió un color o modelo, va adentro del mensaje — es lo
 * que evita el ida y vuelta de "¿cuál de ellas?" por WhatsApp.
 */
export function pieceMessage(pieceName: string, variante?: string) {
  const pieza = variante ? `${pieceName} (${variante})` : pieceName;
  return `¡Hola ${site.name}! 👋 Vi la web y me interesa: ${pieza}. ¿Me pasás precio y disponibilidad?`;
}

/** Mensaje genérico, para los botones que no son de una pieza. */
export const generalMessage = `¡Hola ${site.name}! 👋 Vi la web y quería hacer una consulta.`;

