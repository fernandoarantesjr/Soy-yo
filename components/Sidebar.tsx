"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { categoriasActivas } from "@/content/categorias";
import { fmt, getDiccionario, type Idioma } from "@/content/i18n";
import { site } from "@/content/site";
import { generalMessage } from "@/lib/whatsapp";
import { FacebookIcon, InstagramIcon } from "./icons";
import { SelectorIdioma } from "./SelectorIdioma";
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
export function Sidebar({ lang }: { lang: Idioma }) {
  const pathname = usePathname();
  const [abierto, setAbierto] = useState(false);
  const dic = getDiccionario(lang);
  const categorias = categoriasActivas();

  const activo = pathname?.includes("/categoria/")
    ? pathname.split("/categoria/")[1]?.split("/")[0]
    : undefined;

  const enlace = (slug: string, nombre: string, onClick?: () => void) => (
    <li key={slug}>
      <Link
        href={`/${lang}/categoria/${slug}`}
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

  const marca = fmt(dic.nav.irAInicio, { tienda: site.name });

  return (
    <>
      {/* La columna, de lg para arriba */}
      <aside className="fixed inset-y-0 left-0 z-40 hidden w-56 border-r border-line bg-bg-soft lg:flex lg:flex-col">
        <div className="flex h-full flex-col overflow-y-auto px-6 py-8">
          <Link href={`/${lang}`} className="flex items-center gap-3" aria-label={marca}>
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

          <nav aria-label={dic.nav.menu} className="mt-12">
            <span className="eyebrow block text-gold">{dic.nav.menu}</span>
            <ul className="mt-4 flex flex-col">
              {categorias.map((c) =>
                enlace(c.slug, dic.categoriasTexto[c.slug].nombre),
              )}
            </ul>
          </nav>

          <div className="mt-10 border-t border-line pt-5">
            <Link
              href={`/${lang}#visitanos`}
              className="block py-2 text-sm font-light text-fg/60 transition-colors hover:text-gold-bright"
            >
              {dic.nav.dondeEstamos}
            </Link>
            <Link
              href={`/${lang}#contacto`}
              className="block py-2 text-sm font-light text-fg/60 transition-colors hover:text-gold-bright"
            >
              {dic.nav.contacto}
            </Link>
          </div>

          <div className="mt-auto pt-8">
            <SelectorIdioma lang={lang} className="-mx-2" />
            <div className="mt-4 flex items-center gap-2">
              <ThemeToggle etiqueta={dic.comun.cambiarTema} />
              <Red
                href={site.instagram}
                etiqueta={fmt(dic.footer.seguinosInstagram, {
                  handle: site.instagramHandle,
                })}
              >
                <InstagramIcon className="size-[17px]" />
              </Red>
              {site.facebook ? (
                <Red
                  href={site.facebook}
                  etiqueta={fmt(dic.footer.seguinosFacebook, { tienda: site.name })}
                >
                  <FacebookIcon className="size-[17px]" />
                </Red>
              ) : null}
            </div>
          </div>
        </div>
      </aside>

      {/* Arriba a la derecha, lo único que queda en el borde superior */}
      <div className="fixed top-6 right-6 z-50 hidden lg:block">
        <WhatsAppButton
          message={generalMessage(lang)}
          className="!px-6 !py-3.5 shadow-[var(--shadow-float)]"
          srLabel={dic.comun.abreWhatsApp}
        >
          {dic.nav.hacerPedido}
        </WhatsAppButton>
      </div>

      {/* Barra de arriba, solo en pantalla chica */}
      <div className="fixed inset-x-0 top-0 z-50 flex items-center justify-between gap-3 border-b border-line bg-bg/90 px-4 py-2.5 backdrop-blur-xl lg:hidden">
        <Link href={`/${lang}`} className="flex items-center gap-2.5" aria-label={marca}>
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
            message={generalMessage(lang)}
            className="!px-4 !py-2.5 !text-sm"
            srLabel={dic.comun.abreWhatsApp}
          >
            {dic.nav.pedir}
          </WhatsAppButton>
          <button
            type="button"
            onClick={() => setAbierto((v) => !v)}
            aria-expanded={abierto}
            aria-controls="menu-movil"
            aria-label={abierto ? dic.nav.cerrarMenu : dic.nav.abrirMenu}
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
          <span className="eyebrow block text-gold">{dic.nav.menu}</span>
          <ul className="mt-2 grid grid-cols-2 gap-x-6">
            {categorias.map((c) =>
              enlace(c.slug, dic.categoriasTexto[c.slug].nombre, () =>
                setAbierto(false),
              ),
            )}
          </ul>
          <div className="mt-3 flex gap-6 border-t border-line pt-3">
            <Link
              href={`/${lang}#visitanos`}
              onClick={() => setAbierto(false)}
              className="text-sm font-light text-fg/60"
            >
              {dic.nav.dondeEstamos}
            </Link>
            <Link
              href={`/${lang}#contacto`}
              onClick={() => setAbierto(false)}
              className="text-sm font-light text-fg/60"
            >
              {dic.nav.contacto}
            </Link>
          </div>
          <div className="mt-3 flex items-center justify-between border-t border-line pt-3">
            <SelectorIdioma lang={lang} className="-mx-2" />
            <ThemeToggle etiqueta={dic.comun.cambiarTema} />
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
