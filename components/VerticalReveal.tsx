"use client";

import { motion, useReducedMotion } from "motion/react";

export type Segment = {
  text: string;
  /** Classes extra para esse trecho (ex.: o dourado em itálico). */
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
 * Inspirado no padrão "vertical cut reveal" — é o que dá cara de editorial ao hero.
 */
export function VerticalReveal({ segments, className = "", delay = 0.1 }: Props) {
  const reduced = useReducedMotion();

  const words = segments.flatMap((seg, si) =>
    seg.text.split(" ").map((word, wi) => ({
      word,
      className: seg.className,
      key: `${si}-${wi}`,
    })),
  );

  if (reduced) {
    return (
      <h1 className={className}>
        {segments.map((seg, i) => (
          <span key={i} className={seg.className}>
            {i > 0 ? " " : ""}
            {seg.text}
          </span>
        ))}
      </h1>
    );
  }

  return (
    <h1 className={className}>
      {/* O texto corrido fica para leitores de tela; as palavras animadas são decorativas */}
      <span className="sr-only">{segments.map((s) => s.text).join(" ")}</span>
      <span aria-hidden="true">
        {words.map(({ word, className: wordClass, key }, i) => (
          <span key={key} className="inline-block overflow-hidden pb-[0.12em] align-bottom">
            <motion.span
              className={`inline-block ${wordClass ?? ""}`}
              initial={{ y: "110%" }}
              animate={{ y: "0%" }}
              transition={{
                duration: 0.85,
                delay: delay + i * 0.075,
                ease: [0.22, 1, 0.36, 1],
              }}
            >
              {word}
            </motion.span>
            {i < words.length - 1 ? <span>&nbsp;</span> : null}
          </span>
        ))}
      </span>
    </h1>
  );
}
