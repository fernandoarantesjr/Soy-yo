"use client";

import Image from "next/image";
import { createContext, useCallback, useContext, useEffect, useRef, useState } from "react";
import type { Piece } from "@/content/pieces";
import { fotosDe, precioFormateado } from "@/content/pieces";
import { site } from "@/content/site";
import { pieceMessage } from "@/lib/whatsapp";
import { WhatsAppButton } from "./WhatsAppButton";
import { ArrowIcon } from "./icons";

const AbrirCtx = createContext<(p: Piece) => void>(() => {});

/** Abre o detalhe de uma peça. Só funciona dentro do provedor abaixo. */
export function useAbrirPieza() {
  return useContext(AbrirCtx);
}

/**
 * Um único diálogo serve a vitrine inteira.
 *
 * Fosse um por card, a página carregaria vinte diálogos no DOM para mostrar
 * um. Então o estado mora aqui e os cards só pedem "abre essa peça".
 *
 * É o elemento <dialog> do próprio navegador, não uma div fingindo de modal:
 * daí vêm de graça o fechar no Esc, o foco preso dentro e o fundo inerte.
 */
export function PiezaDialogProvider({ children }: { children: React.ReactNode }) {
  const [pieza, setPieza] = useState<Piece | null>(null);
  const abrir = useCallback((p: Piece) => setPieza(p), []);
  const cerrar = useCallback(() => setPieza(null), []);

  return (
    <AbrirCtx.Provider value={abrir}>
      {children}
      <PiezaDialog pieza={pieza} cerrar={cerrar} />
    </AbrirCtx.Provider>
  );
}

function PiezaDialog({ pieza, cerrar }: { pieza: Piece | null; cerrar: () => void }) {
  const ref = useRef<HTMLDialogElement | null>(null);

  useEffect(() => {
    const d = ref.current;
    if (!d) return;
    if (pieza && !d.open) d.showModal();
    if (!pieza && d.open) d.close();
  }, [pieza]);

  // Trava a rolagem do fundo enquanto está aberto
  useEffect(() => {
    if (!pieza) return;
    const antes = document.documentElement.style.overflow;
    document.documentElement.style.overflow = "hidden";
    return () => {
      document.documentElement.style.overflow = antes;
    };
  }, [pieza]);

  return (
    <dialog
      ref={ref}
      onClose={cerrar}
      onClick={(e) => {
        // Clique no fundo, fora do conteúdo, fecha
        if (e.target === ref.current) cerrar();
      }}
      aria-label={pieza?.name}
      className="m-auto w-[min(1040px,94vw)] max-w-none rounded-2xl border border-line bg-surface
                 p-0 text-fg backdrop:bg-black/70 backdrop:backdrop-blur-sm
                 open:animate-[aparecer_.25s_ease-out]"
    >
      {/*
        A `key` remonta o conteúdo a cada peça. É o que zera a variante e a foto
        escolhidas sem precisar de um efeito copiando prop para estado.
      */}
      {pieza ? <Contenido key={pieza.id} pieza={pieza} cerrar={cerrar} /> : null}
    </dialog>
  );
}

function Contenido({ pieza, cerrar }: { pieza: Piece; cerrar: () => void }) {
  const [varianteId, setVarianteId] = useState(pieza.variantes?.[0]?.id);
  const [foto, setFoto] = useState(0);

  const fotos = fotosDe(pieza, varianteId);
  const variante = pieza.variantes?.find((v) => v.id === varianteId);
  const total = fotos.length;

  const mover = useCallback(
    (passo: number) => setFoto((i) => (i + passo + total) % total),
    [total],
  );

  // Setas do teclado passam as fotos
  useEffect(() => {
    if (total < 2) return;
    const aoTeclar = (e: KeyboardEvent) => {
      if (e.key === "ArrowRight") mover(1);
      if (e.key === "ArrowLeft") mover(-1);
    };
    window.addEventListener("keydown", aoTeclar);
    return () => window.removeEventListener("keydown", aoTeclar);
  }, [mover, total]);

  return (
    <div className="grid max-h-[88svh] grid-cols-1 overflow-y-auto lg:grid-cols-[1.15fr_1fr] lg:overflow-visible">
      <button
        type="button"
        onClick={cerrar}
        aria-label="Cerrar"
        className="absolute top-3 right-3 z-20 flex size-9 items-center justify-center rounded-full
                   bg-bg/80 text-fg/70 backdrop-blur-sm transition-colors hover:text-fg"
      >
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" className="size-4" aria-hidden="true">
          <path d="M6 6l12 12M18 6L6 18" />
        </svg>
      </button>

      {/* Galeria */}
      <div className="relative bg-bg-soft">
        <div className="relative aspect-4/5 sm:aspect-square lg:aspect-4/5">
          <Image
            key={fotos[foto]}
            src={fotos[foto]}
            alt={`${pieza.name}${variante ? ` — ${variante.nombre}` : ""}`}
            fill
            sizes="(min-width: 1024px) 560px, 94vw"
            className="object-cover"
            priority
          />
          {total > 1 ? (
            <>
              <Flecha lado="izq" onClick={() => mover(-1)} />
              <Flecha lado="der" onClick={() => mover(1)} />
              <span className="absolute right-3 bottom-3 rounded-full bg-black/55 px-2.5 py-1 text-[0.6875rem] font-medium text-white tabular-nums">
                {foto + 1}/{total}
              </span>
            </>
          ) : null}
        </div>

        {total > 1 ? (
          <div className="no-scrollbar flex gap-2 overflow-x-auto p-3">
            {fotos.map((f, i) => (
              <button
                key={f}
                type="button"
                onClick={() => setFoto(i)}
                aria-label={`Foto ${i + 1}`}
                aria-current={i === foto}
                className={`relative size-14 shrink-0 overflow-hidden rounded-lg border transition-colors sm:size-16 ${
                  i === foto ? "border-gold" : "border-line hover:border-gold/50"
                }`}
              >
                <Image src={f} alt="" fill sizes="64px" className="object-cover" />
              </button>
            ))}
          </div>
        ) : null}
      </div>

      {/* Dados e pedido */}
      <div className="flex flex-col p-6 sm:p-8">
        {pieza.badge ? (
          <span className="eyebrow mb-3 w-fit rounded-full border border-gold/35 px-3 py-1.5 text-gold">
            {pieza.badge}
          </span>
        ) : null}

        <h2 className="font-display text-2xl leading-tight font-bold tracking-[-0.03em] sm:text-3xl">
          {pieza.name}
        </h2>
        <p className="mt-3 text-sm leading-relaxed font-light text-fg/70 sm:text-base">
          {pieza.blurb}
        </p>

        {site.mostrarPrecios ? (
          <p className="mt-5 font-display text-2xl font-bold tracking-[-0.02em] text-gold">
            {precioFormateado(pieza)}
          </p>
        ) : null}

        {pieza.variantes?.length ? (
          <div className="mt-7">
            <span className="eyebrow block text-fg/60">
              {pieza.variantLabel ?? "Opciones"}
              {variante ? <span className="text-fg"> · {variante.nombre}</span> : null}
            </span>
            <div className="mt-3 flex flex-wrap gap-2">
              {pieza.variantes.map((v) => (
                <button
                  key={v.id}
                  type="button"
                  onClick={() => {
                    setVarianteId(v.id);
                    setFoto(0);
                  }}
                  aria-pressed={v.id === varianteId}
                  className={`flex items-center gap-2 rounded-full border px-3.5 py-2 text-sm transition-colors ${
                    v.id === varianteId
                      ? "border-gold bg-gold/10 text-fg"
                      : "border-line text-fg/70 hover:border-gold/50 hover:text-fg"
                  }`}
                >
                  {v.swatch ? (
                    <span
                      aria-hidden="true"
                      className="size-3.5 rounded-full ring-1 ring-black/15"
                      style={{ backgroundColor: v.swatch }}
                    />
                  ) : null}
                  {v.nombre}
                </button>
              ))}
            </div>
          </div>
        ) : null}

        <div className="mt-auto pt-8">
          <WhatsAppButton
            message={pieceMessage(pieza.name, variante?.nombre)}
            className="w-full"
            srLabel="Abre WhatsApp en una pestaña nueva"
          >
            Pedir por WhatsApp
          </WhatsAppButton>
          <p className="mt-3 text-center text-xs leading-relaxed text-fg/55">
            Se abre WhatsApp con el mensaje ya escrito
            {variante ? `, incluyendo "${variante.nombre}"` : ""}.
          </p>
        </div>
      </div>
    </div>
  );
}

function Flecha({ lado, onClick }: { lado: "izq" | "der"; onClick: () => void }) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-label={lado === "izq" ? "Foto anterior" : "Foto siguiente"}
      className={`absolute top-1/2 z-10 flex size-9 -translate-y-1/2 items-center justify-center
                  rounded-full bg-black/45 text-white backdrop-blur-sm transition-colors
                  hover:bg-black/70 ${lado === "izq" ? "left-3" : "right-3"}`}
    >
      <ArrowIcon className={`size-4 ${lado === "izq" ? "rotate-180" : ""}`} />
    </button>
  );
}
