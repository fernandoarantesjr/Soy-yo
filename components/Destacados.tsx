"use client";

import Image from "next/image";
import { useEffect, useRef } from "react";
import { useReducedMotion } from "motion/react";
import type { Piece } from "@/content/pieces";
import { precioFormateado } from "@/content/pieces";
import { site } from "@/content/site";
import { useAbrirPieza } from "./PieceDialog";
import { ArrowIcon } from "./icons";

/** Velocidade do passeio automático, em pixels por segundo. */
const SPEED = 26;
/** Tempo parado depois que a pessoa solta o dedo, antes de voltar a andar. */
const RESUME_DELAY = 2500;

/**
 * Carrossel infinito das peças em destaque.
 *
 * Anda sozinho e devagar, mas não prende ninguém: dá para arrastar com o dedo
 * ou com o mouse a qualquer momento, e aí ele para e só volta depois de um tempo.
 * O truque do "infinito" é renderizar a lista três vezes e começar no meio —
 * assim dá para rolar para os dois lados sem nunca bater no fim.
 */
export function Destacados({ pieces }: { pieces: Piece[] }) {
  const trackRef = useRef<HTMLDivElement>(null);
  const pausedRef = useRef(false);
  const resumeTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const reduced = useReducedMotion();

  const pause = () => {
    pausedRef.current = true;
    if (resumeTimer.current) clearTimeout(resumeTimer.current);
  };

  const resume = (delay = 0) => {
    if (resumeTimer.current) clearTimeout(resumeTimer.current);
    resumeTimer.current = setTimeout(() => {
      pausedRef.current = false;
    }, delay);
  };

  useEffect(() => {
    const el = trackRef.current;
    if (!el || pieces.length === 0) return;

    // Começa no bloco do meio, para sobrar lista dos dois lados
    const start = () => {
      const third = el.scrollWidth / 3;
      if (third > 0) el.scrollLeft = third;
    };
    start();
    // As fotos mudam a largura ao carregar, então recoloca quando isso acontece
    const ro = new ResizeObserver(() => {
      if (el.scrollLeft < 1) start();
    });
    ro.observe(el);

    // Fora da tela o passeio não roda: poupa bateria no celular
    let visible = true;
    const io = new IntersectionObserver(
      ([entry]) => {
        visible = entry.isIntersecting;
      },
      { rootMargin: "120px" },
    );
    io.observe(el);

    let raf = 0;
    let last = performance.now();

    const step = (now: number) => {
      const dt = Math.min(now - last, 64);
      last = now;

      const third = el.scrollWidth / 3;
      if (third > 0) {
        if (visible && !pausedRef.current && !reduced) {
          el.scrollLeft += (dt / 1000) * SPEED;
        }
        // Emenda invisível: pula um bloco inteiro, que é idêntico ao atual
        if (el.scrollLeft >= third * 2) el.scrollLeft -= third;
        else if (el.scrollLeft <= third * 0.04) el.scrollLeft += third;
      }

      raf = requestAnimationFrame(step);
    };

    raf = requestAnimationFrame(step);
    return () => {
      cancelAnimationFrame(raf);
      ro.disconnect();
      io.disconnect();
      if (resumeTimer.current) clearTimeout(resumeTimer.current);
    };
  }, [pieces.length, reduced]);

  if (pieces.length === 0) return null;

  return (
    <div className="relative">
      <div
        ref={trackRef}
        role="region"
        aria-label="Lo más pedido"
        className="no-scrollbar flex gap-4 overflow-x-auto px-5 [scroll-behavior:auto] sm:gap-5 sm:px-8"
        onPointerEnter={pause}
        onPointerLeave={() => resume()}
        onPointerDown={pause}
        onPointerUp={() => resume(RESUME_DELAY)}
        onPointerCancel={() => resume(RESUME_DELAY)}
        onFocusCapture={pause}
        onBlurCapture={() => resume()}
      >
        {[0, 1, 2].map((copy) =>
          pieces.map((piece) => (
            <Card
              key={`${copy}-${piece.id}`}
              piece={piece}
              /* Só o bloco do meio existe para leitores de tela e para o Tab */
              decorative={copy !== 1}
            />
          )),
        )}
      </div>

      {/* As pontas se apagam, para o trilho não cortar seco */}
      <div className="pointer-events-none absolute inset-y-0 left-0 z-10 w-10 bg-gradient-to-r from-bg via-bg/80 to-transparent sm:w-24" />
      <div className="pointer-events-none absolute inset-y-0 right-0 z-10 w-10 bg-gradient-to-l from-bg via-bg/80 to-transparent sm:w-24" />
    </div>
  );
}

function Card({ piece, decorative }: { piece: Piece; decorative: boolean }) {
  const abrir = useAbrirPieza();
  return (
    <button
      type="button"
      onClick={() => abrir(piece)}
      aria-hidden={decorative || undefined}
      tabIndex={decorative ? -1 : undefined}
      aria-label={`Ver ${piece.name}`}
      className="group relative block w-[228px] shrink-0 overflow-hidden rounded-2xl border border-line
                 text-left transition-colors duration-300 ease-out select-none
                 hover:border-gold/45 sm:w-[278px]"
    >
      <div className="relative aspect-3/4">
        <Image
          src={piece.image}
          alt={decorative ? "" : piece.alt}
          fill
          draggable={false}
          sizes="(min-width: 640px) 278px, 228px"
          className="object-cover transition-transform duration-[900ms] ease-out motion-safe:group-hover:scale-[1.07]"
        />
      </div>

      {/*
        O nome senta sobre a foto, então o véu é escuro nos DOIS temas:
        texto claro sobre escuro é o que se lê em cima de qualquer imagem.
        Seguir o tema aqui deixaria o claro com uma lavagem branca na peça.
      */}
      <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/88 via-black/50 via-38% to-transparent p-4 pt-16 sm:p-5 sm:pt-20">
        <h4 className="font-display text-base leading-tight font-bold tracking-[-0.025em] text-white sm:text-lg">
          {piece.name}
        </h4>
        <span className="mt-2 flex items-center justify-between gap-3">
          <span className="flex items-center gap-2 text-[0.8125rem] leading-none font-medium text-gold-fill transition-colors duration-300 group-hover:text-white">
            Ver y pedir
            <ArrowIcon className="size-3.5 transition-transform duration-300 group-hover:translate-x-1" />
          </span>
          {site.mostrarPrecios ? (
            <span className="text-[0.8125rem] leading-none font-semibold text-white/90 tabular-nums">
              {precioFormateado(piece)}
            </span>
          ) : null}
        </span>
      </div>
    </button>
  );
}
