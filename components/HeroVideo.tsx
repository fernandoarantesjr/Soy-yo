"use client";

import { useEffect, useState } from "react";

const POSTER = "/video/costanera-poster.webp";

/**
 * Vídeo da Costanera de Encarnación ao fundo do hero.
 *
 * Regras de carga, nessa ordem:
 *  - o cartaz (116 KB) é o fundo e aparece de imediato; o vídeo entra por cima
 *    com transição quando estiver pronto, então nunca há um buraco na tela;
 *  - quem pediu menos movimento no sistema, ou está com economia de dados ligada,
 *    fica só no cartaz e não baixa vídeo nenhum;
 *  - abaixo de 768px vai a versão de 1280 (0,8 MB) em vez da de 1920 (2 MB);
 *  - o `src` só é definido depois da montagem, para o vídeo nunca competir com
 *    o primeiro desenho da página.
 *
 * A opacidade vem do tema (`--video-opacity`), porque sobre o fundo claro ele
 * precisa pesar menos do que sobre o escuro.
 */
export function HeroVideo() {
  const [src, setSrc] = useState<string | null>(null);
  const [pronto, setPronto] = useState(false);

  useEffect(() => {
    const menosMovimento = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const conexao = (
      navigator as Navigator & { connection?: { saveData?: boolean } }
    ).connection;
    if (menosMovimento || conexao?.saveData === true) return;

    // Espera o navegador ficar ocioso: o vídeo não disputa banda nem linha de
    // execução com o primeiro desenho da página.
    const agendar =
      window.requestIdleCallback ?? ((cb: () => void) => window.setTimeout(cb, 300));
    const cancelar = window.cancelIdleCallback ?? window.clearTimeout;

    const id = agendar(() => {
      setSrc(
        window.innerWidth < 768
          ? "/video/costanera-1280.mp4"
          : "/video/costanera-1920.mp4",
      );
    });

    return () => cancelar(id as number);
  }, []);

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 overflow-hidden [opacity:var(--video-opacity)]"
    >
      <div
        className="absolute inset-0 bg-cover bg-center"
        style={{ backgroundImage: `url(${POSTER})` }}
      />
      {src ? (
        <video
          src={src}
          poster={POSTER}
          autoPlay
          loop
          muted
          playsInline
          preload="auto"
          onCanPlay={() => setPronto(true)}
          className={`absolute inset-0 size-full object-cover transition-opacity duration-[1200ms] ease-out ${
            pronto ? "opacity-100" : "opacity-0"
          }`}
        />
      ) : null}
    </div>
  );
}
