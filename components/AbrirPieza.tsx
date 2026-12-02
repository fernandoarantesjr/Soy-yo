"use client";

import type { Piece } from "@/content/pieces";
import { useAbrirPieza } from "./PieceDialog";

/**
 * Torna um pedaço do card clicável para abrir o detalhe.
 * Fica separado porque a vitrine é componente de servidor: só este pedacinho
 * precisa rodar no navegador.
 */
export function AbrirPieza({
  pieza,
  className = "",
  children,
}: {
  pieza: Piece;
  className?: string;
  children: React.ReactNode;
}) {
  const abrir = useAbrirPieza();
  return (
    <button
      type="button"
      onClick={() => abrir(pieza)}
      aria-label={`Ver ${pieza.name}`}
      className={className}
    >
      {children}
    </button>
  );
}
