"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";
import { categoriasActivas } from "@/content/categorias";
import { site } from "@/content/site";
import { generalMessage } from "@/lib/whatsapp";
import { ThemeToggle } from "./ThemeToggle";
import { WhatsAppButton } from "./WhatsAppButton";

/**
 * Los enlaces van con "/" adelante a propósito: desde una página de categoría,
 * un "#categorias" pelado no lleva a ningún lado.
 */
const links = [
  { href: "/#categorias", label: "Categorías" },
  { href: "/#visitanos", label: "Visitanos" },
];

/**
 * Header "ilha": nasce largo e transparente sobre o hero e, ao rolar,
 * encolhe numa pílula de vidro flutuante no centro.
 */
export function Header() {
  const [docked, setDocked] = useState(false);
  const [abierto, setAbierto] = useState(false);
  const categorias = categoriasActivas();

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
        <Link href="/" className="flex items-center gap-3" aria-label={`${site.name} — inicio`}>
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
        </Link>

        <nav className="hidden items-center gap-9 lg:flex" aria-label="Secciones">
          {links.map((l) => (
            <Link
              key={l.href}
              href={l.href}
              className="relative text-sm text-fg/70 transition-colors duration-300 hover:text-fg
                         after:absolute after:-bottom-1.5 after:left-0 after:h-px after:w-0 after:bg-gold
                         after:transition-all after:duration-300 hover:after:w-full"
            >
              {l.label}
            </Link>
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

          {/* Menú de categorías para pantallas chicas, donde la nav no entra */}
          <button
            type="button"
            onClick={() => setAbierto((v) => !v)}
            aria-expanded={abierto}
            aria-controls="menu-movil"
            aria-label={abierto ? "Cerrar menú" : "Abrir menú"}
            className="flex size-10 items-center justify-center rounded-full border border-line
                       text-fg/75 transition-colors hover:border-gold/50 hover:text-gold lg:hidden"
          >
            <svg
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.8"
              strokeLinecap="round"
              className="size-[18px]"
              aria-hidden="true"
            >
              {abierto ? <path d="M6 6l12 12M18 6L6 18" /> : <path d="M4 8h16M4 16h16" />}
            </svg>
          </button>
        </div>
      </div>

      {abierto ? (
        <div
          id="menu-movil"
          className="mx-auto mt-2 max-w-5xl rounded-2xl border border-line bg-bg/95 p-3 shadow-[var(--shadow-float)] backdrop-blur-xl lg:hidden"
        >
          <ul className="grid grid-cols-2 gap-2">
            {categorias.map((c) => (
              <li key={c.slug}>
                <Link
                  href={`/categoria/${c.slug}`}
                  onClick={() => setAbierto(false)}
                  className="block rounded-xl border border-line px-4 py-3 text-sm text-fg/80
                             transition-colors hover:border-gold/55 hover:bg-gold/10 hover:text-gold-bright"
                >
                  {c.nombre}
                </Link>
              </li>
            ))}
          </ul>
          <Link
            href="/#visitanos"
            onClick={() => setAbierto(false)}
            className="mt-2 block rounded-xl border border-line px-4 py-3 text-center text-sm text-fg/80
                       transition-colors hover:border-gold/55 hover:bg-gold/10 hover:text-gold-bright"
          >
            Dónde estamos
          </Link>
        </div>
      ) : null}
    </header>
  );
}
