"use client";

import Image from "next/image";
import { useEffect, useState } from "react";
import { site } from "@/content/site";
import { generalMessage } from "@/lib/whatsapp";
import { ThemeToggle } from "./ThemeToggle";
import { WhatsAppButton } from "./WhatsAppButton";

const links = [
  { href: "#vitrina", label: "Vitrina" },
  { href: "#visitanos", label: "Visitanos" },
];

/**
 * Header "ilha": nasce largo e transparente sobre o hero e, ao rolar,
 * encolhe numa pílula de vidro flutuante no centro.
 */
export function Header() {
  const [docked, setDocked] = useState(false);

  useEffect(() => {
    const onScroll = () => setDocked(window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header className="fixed inset-x-0 top-0 z-50 px-3 pt-3 sm:px-5 sm:pt-4">
      <div
        className={`mx-auto flex items-center justify-between gap-4 rounded-full backdrop-blur-xl
                    transition-[max-width,padding,background-color,border-color,box-shadow] duration-500 ease-out ${
          docked
            ? "max-w-5xl border border-line bg-bg/75 px-3 py-2 shadow-[var(--shadow-float)] sm:px-4 sm:py-2.5"
            : "max-w-7xl border border-transparent bg-transparent px-2 py-3 shadow-none sm:px-5 sm:py-4"
        }`}
      >
        <a href="#top" className="flex items-center gap-3" aria-label={`${site.name} — inicio`}>
          <Image
            src="/img/logo.jpg"
            alt=""
            width={44}
            height={44}
            className={`rounded-full ring-1 ring-gold/30 transition-[width,height] duration-500 ${
              docked ? "size-9" : "size-9 sm:size-11"
            }`}
          />
          <span className="flex flex-col leading-none">
            <span className="font-display text-base font-extrabold tracking-[-0.035em] text-fg sm:text-lg">
              {site.name}
            </span>
            <span
              className={`eyebrow overflow-hidden text-gold/70 transition-[height,opacity,margin] duration-500 ${
                docked ? "mt-0 hidden h-0 opacity-0" : "mt-1 hidden h-3 opacity-100 sm:block"
              }`}
            >
              {site.address.city}, PY
            </span>
          </span>
        </a>

        <nav className="hidden items-center gap-9 lg:flex" aria-label="Secciones">
          {links.map((l) => (
            <a
              key={l.href}
              href={l.href}
              className="relative text-sm text-fg/70 transition-colors duration-300 hover:text-fg
                         after:absolute after:-bottom-1.5 after:left-0 after:h-px after:w-0 after:bg-gold
                         after:transition-all after:duration-300 hover:after:w-full"
            >
              {l.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-2 sm:gap-3">
          <ThemeToggle />
          <WhatsAppButton
            message={generalMessage}
            className="!px-5 !py-3 sm:!px-6 sm:!py-3.5"
            srLabel="Abre WhatsApp en una pestaña nueva"
          >
            <span className="hidden sm:inline">Hacer un pedido</span>
            <span className="sm:hidden">Pedir</span>
          </WhatsAppButton>
        </div>
      </div>
    </header>
  );
}
