"use client";

import { motion, useReducedMotion } from "motion/react";

export type Segment = {
  text: string;
  /** Classes extra para esse trecho (ex.: o dourado pesado). */
  className?: string;
};

type Props = {
  segments: Segment[];
  className?: string;
  /** Atraso antes da primeira palavra, em segundos. */
  delay?: number;
};

/**
 * Título que revela palavra por palavra, cada uma subindo de trás de uma máscara.
 *
 * Cada segmento vira uma LINHA própria, em vez de deixar o texto quebrar sozinho:
 * assim a quebra é desenhada e não sobra palavra solta na última linha.
 *
 * Sobre as medidas da máscara: a Archivo tem caixa de 1,09em (0,88 acima da base
 * e 0,21 abaixo) e tinta de 0,72em acima e 0,18em abaixo. Com entrelinha apertada
 * a máscara precisa de folga em cima e embaixo, senão a tinta de uma linha encosta
 * na da seguinte e o título parece cortado. Daí o pt/pb abaixo — não mexer sem
 * refazer essa conta.
 */
export function VerticalReveal({ segments, className = "", delay = 0.1 }: Props) {
  const reduced = useReducedMotion();
  const texto = segments.map((s) => s.text).join(" ");

  if (reduced) {
    return (
      <h1 className={className}>
        {segments.map((seg, i) => (
          <span key={i} className={`block ${seg.className ?? ""}`}>
            {seg.text}
          </span>
        ))}
      </h1>
    );
  }

  let ordem = 0;

  return (
    <h1 className={className}>
      {/* O texto corrido fica para leitores de tela; as palavras animadas são decorativas */}
      <span className="sr-only">{texto}</span>
      <span aria-hidden="true">
        {segments.map((seg, si) => {
          const palavras = seg.text.split(" ");
          return (
            <span key={si} className="block">
              {palavras.map((palavra, wi) => {
                const i = ordem++;
                return (
                  <span
                    key={`${si}-${wi}`}
                    className="inline-block overflow-hidden pt-[0.08em] pb-[0.16em] align-bottom"
                  >
                    <motion.span
                      className={`inline-block ${seg.className ?? ""}`}
                      initial={{ y: "115%" }}
                      animate={{ y: "0%" }}
                      transition={{
                        duration: 0.85,
                        delay: delay + i * 0.075,
                        ease: [0.22, 1, 0.36, 1],
                      }}
                    >
                      {palavra}
                    </motion.span>
                    {wi < palavras.length - 1 ? <span>&nbsp;</span> : null}
                  </span>
                );
              })}
            </span>
          );
        })}
      </span>
    </h1>
  );
}
