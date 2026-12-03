"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { categoriasActivas } from "@/content/categorias";
import { site } from "@/content/site";
import { generalMessage } from "@/lib/whatsapp";
import { FacebookIcon, InstagramIcon } from "./icons";
import { ThemeToggle } from "./ThemeToggle";
import { WhatsAppButton } from "./WhatsAppButton";

/**
 * El menú al costado, como en el boceto de la tienda: una columna fija que
 * acompaña todo el sitio, no una sección más.
 *
 * No hay barra de navegación arriba. Arriba queda una sola cosa, "Hacer un
 * pedido", que es lo único que el sitio quiere que pase.
 *
 * En pantalla chica no hay columna: la misma lista se abre desde la barra de
 * arriba.
 */
export function Sidebar() {
  const pathname = usePathname();
  const [abierto, setAbierto] = useState(false);
  const categorias = categoriasActivas();

  const activo = pathname?.startsWith("/categoria/")
    ? pathname.split("/")[2]
    : undefined;

  const enlace = (slug: string, nombre: string, onClick?: () => void) => (
    <li key={slug}>
      <Link
        href={`/categoria/${slug}`}
        onClick={onClick}
        aria-current={slug === activo ? "page" : undefined}
        className={`block py-2 font-display text-[1.0625rem] tracking-[-0.02em] transition-colors ${
          slug === activo
            ? "font-bold text-gold"
            : "font-light text-fg/75 hover:text-gold-bright"
        }`}
      >
        {nombre}
      </Link>
    </li>
  );

  return (
    <>
      {/* La columna, de lg para arriba */}
      <aside className="fixed inset-y-0 left-0 z-40 hidden w-56 border-r border-line bg-bg-soft lg:flex lg:flex-col">
        <div className="flex h-full flex-col overflow-y-auto px-6 py-8">
          <Link
            href="/"
            className="flex items-center gap-3"
            aria-label={`${site.name} — inicio`}
          >
            <Image
              src="/img/logo.jpg"
              alt=""
              width={44}
              height={44}
              className="size-10 shrink-0 rounded-full ring-1 ring-gold/30"
            />
            <span className="flex min-w-0 flex-col leading-none">
              <span className="font-display text-lg font-extrabold tracking-[-0.035em] text-fg">
                {site.name}
              </span>
              <span className="eyebrow mt-1.5 text-gold/70">
                {site.address.city}, PY
              </span>
            </span>
          </Link>

          <nav aria-label="Categorías" className="mt-12">
            <span className="eyebrow block text-gold">Menú</span>
            <ul className="mt-4 flex flex-col">
              {categorias.map((c) => enlace(c.slug, c.nombre))}
            </ul>
          </nav>

          <div className="mt-10 border-t border-line pt-5">
            <Link
              href="/#visitanos"
              className="block py-2 text-sm font-light text-fg/60 transition-colors hover:text-gold-bright"
            >
              Dónde estamos
            </Link>
            <Link
              href="/#contacto"
              className="block py-2 text-sm font-light text-fg/60 transition-colors hover:text-gold-bright"
            >
              Contacto
            </Link>
          </div>

          <div className="mt-auto flex items-center gap-2 pt-8">
            <ThemeToggle />
            <Red href={site.instagram} etiqueta={`Instagram, ${site.instagramHandle}`}>
              <InstagramIcon className="size-[17px]" />
            </Red>
            {site.facebook ? (
              <Red href={site.facebook} etiqueta={`Facebook de ${site.name}`}>
                <FacebookIcon className="size-[17px]" />
              </Red>
            ) : null}
          </div>
        </div>
      </aside>

      {/* Arriba a la derecha, lo único que queda en el borde superior */}
      <div className="fixed top-6 right-6 z-50 hidden lg:block">
        <WhatsAppButton
          message={generalMessage}
          className="!px-6 !py-3.5 shadow-[var(--shadow-float)]"
          srLabel="Abre WhatsApp en una pestaña nueva"
        >
          Hacer un pedido
        </WhatsAppButton>
      </div>

      {/* Barra de arriba, solo en pantalla chica */}
      <div className="fixed inset-x-0 top-0 z-50 flex items-center justify-between gap-3 border-b border-line bg-bg/90 px-4 py-2.5 backdrop-blur-xl lg:hidden">
        <Link href="/" className="flex items-center gap-2.5" aria-label={`${site.name} — inicio`}>
          <Image
            src="/img/logo.jpg"
            alt=""
            width={36}
            height={36}
            className="size-9 rounded-full ring-1 ring-gold/30"
          />
          <span className="font-display text-base font-extrabold tracking-[-0.035em] text-fg">
            {site.name}
          </span>
        </Link>

        <div className="flex items-center gap-2">
          <WhatsAppButton
            message={generalMessage}
            className="!px-4 !py-2.5 !text-sm"
            srLabel="Abre WhatsApp en una pestaña nueva"
          >
            Pedir
          </WhatsAppButton>
          <button
            type="button"
            onClick={() => setAbierto((v) => !v)}
            aria-expanded={abierto}
            aria-controls="menu-movil"
            aria-label={abierto ? "Cerrar menú" : "Abrir menú"}
            className="flex size-10 shrink-0 items-center justify-center rounded-full border border-line
                       text-fg/75 transition-colors hover:border-gold/50 hover:text-gold"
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
          className="fixed inset-x-0 top-[3.75rem] z-40 border-b border-line bg-bg/97 px-4 py-4 backdrop-blur-xl lg:hidden"
        >
          <span className="eyebrow block text-gold">Menú</span>
          <ul className="mt-2 grid grid-cols-2 gap-x-6">
            {categorias.map((c) => enlace(c.slug, c.nombre, () => setAbierto(false)))}
          </ul>
          <div className="mt-3 flex gap-6 border-t border-line pt-3">
            <Link
              href="/#visitanos"
              onClick={() => setAbierto(false)}
              className="text-sm font-light text-fg/60"
            >
              Dónde estamos
            </Link>
            <Link
              href="/#contacto"
              onClick={() => setAbierto(false)}
              className="text-sm font-light text-fg/60"
            >
              Contacto
            </Link>
          </div>
        </div>
      ) : null}
    </>
  );
}

function Red({
  href,
  etiqueta,
  children,
}: {
  href: string;
  etiqueta: string;
  children: React.ReactNode;
}) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={etiqueta}
      className="flex size-10 items-center justify-center rounded-full border border-line text-fg/70
                 transition-colors hover:border-gold/50 hover:text-gold"
    >
      {children}
    </a>
  );
}
