"use client";

import { MoonIcon, SunIcon } from "./icons";

export const THEME_KEY = "soyyo-theme";

/**
 * Troca entre claro e escuro.
 *
 * O claro é o padrão: quem nunca escolheu nada vê claro, mesmo que o sistema
 * operacional prefira escuro. A escolha fica guardada no navegador de quem
 * visitou, e o script no layout aplica antes da primeira pintura.
 *
 * Qual ícone aparece é decidido por CSS a partir do `data-theme`, não por
 * estado do React — senão o botão nasceria com o ícone errado e piscaria.
 */
export function ThemeToggle({
  etiqueta,
  className = "",
}: {
  /** El texto del botón, ya en el idioma de la página. */
  etiqueta: string;
  className?: string;
}) {
  const toggle = () => {
    const root = document.documentElement;
    const next = root.dataset.theme === "dark" ? "light" : "dark";
    root.dataset.theme = next;
    try {
      localStorage.setItem(THEME_KEY, next);
    } catch {
      // Navegação privada ou cookies bloqueados: troca na mesma, só não lembra.
    }
  };

  return (
    <button
      type="button"
      onClick={toggle}
      aria-label={etiqueta}
      title={etiqueta}
      className={`flex size-9 shrink-0 items-center justify-center rounded-full border border-line
                  text-fg/60 transition-colors duration-300 hover:border-gold/50 hover:text-gold
                  sm:size-10 ${className}`}
    >
      <MoonIcon className="size-[17px] dark:hidden" />
      <SunIcon className="hidden size-[17px] dark:block" />
    </button>
  );
}
