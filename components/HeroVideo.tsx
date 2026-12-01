"use client";

import { useEffect, useRef, useState } from "react";

const POSTER = "/video/costanera-poster.webp";
/** Segundos de esmaecimento em cada ponta do clipe. */
const FADE = 1.4;

/**
 * Vídeo da Costanera de Encarnación ao fundo do hero.
 *
 * O clipe roda inteiro e recomeça. Para a volta não dar um salto, a opacidade
 * do vídeo sobe nos primeiros FADE segundos e desce nos últimos, dissolvendo
 * contra o cartaz que fica por baixo. O cartaz é o PRIMEIRO quadro do clipe:
 * assim a entrada é imperceptível (quadro igual ao de baixo) e só a saída faz
 * dissolução de verdade.
 *
 * Regras de carga, nessa ordem:
 *  - o cartaz (130 KB) é o fundo e aparece de imediato, então nunca há buraco;
 *  - quem pediu menos movimento no sistema, ou está com economia de dados
 *    ligada, fica só no cartaz e não baixa vídeo nenhum;
 *  - abaixo de 768px vai a versão de 1280 (1,0 MB) em vez da de 1920 (2,6 MB);
 *  - o `src` só é definido quando o navegador fica ocioso, para o vídeo nunca
 *    competir com o primeiro desenho da página.
 *
 * A opacidade geral vem do tema (`--video-opacity`): sobre o fundo claro ele
 * precisa pesar menos do que sobre o escuro.
 */
export function HeroVideo() {
  const [src, setSrc] = useState<string | null>(null);
  const videoRef = useRef<HTMLVideoElement | null>(null);

  useEffect(() => {
    const menosMovimento = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const conexao = (
      navigator as Navigator & { connection?: { saveData?: boolean } }
    ).connection;
    if (menosMovimento || conexao?.saveData === true) return;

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

  // Acompanha o tempo do clipe e desenha o fade nas pontas.
  useEffect(() => {
    const v = videoRef.current;
    if (!v) return;

    // Fora da tela não há o que suavizar: poupa trabalho e bateria.
    let naTela = true;
    const io = new IntersectionObserver(([e]) => (naTela = e.isIntersecting), {
      rootMargin: "100px",
    });
    io.observe(v);

    let raf = 0;
    const passo = () => {
      const d = v.duration;
      if (naTela && Number.isFinite(d) && d > FADE * 2) {
        const t = v.currentTime;
        const o = t < FADE ? t / FADE : t > d - FADE ? Math.max(0, (d - t) / FADE) : 1;
        v.style.opacity = o.toFixed(3);
      }
      raf = requestAnimationFrame(passo);
    };
    raf = requestAnimationFrame(passo);

    return () => {
      cancelAnimationFrame(raf);
      io.disconnect();
    };
  }, [src]);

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
          ref={videoRef}
          src={src}
          poster={POSTER}
          autoPlay
          loop
          muted
          playsInline
          preload="auto"
          style={{ opacity: 0 }}
          className="absolute inset-0 size-full object-cover"
        />
      ) : null}
    </div>
  );
}
