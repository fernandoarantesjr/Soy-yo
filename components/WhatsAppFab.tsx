"use client";

import { useEffect, useState } from "react";
import { generalMessage, waLink } from "@/lib/whatsapp";
import { WhatsAppIcon } from "./icons";

/**
 * Botón flotante de WhatsApp.
 * Aparece recién después del hero, para no tapar la primera pantalla.
 */
export function WhatsAppFab() {
  const [show, setShow] = useState(false);

  useEffect(() => {
    const onScroll = () => setShow(window.scrollY > window.innerHeight * 0.65);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <a
      href={waLink(generalMessage)}
      target="_blank"
      rel="noopener noreferrer"
      aria-hidden={!show}
      tabIndex={show ? 0 : -1}
      className={`group fixed right-4 bottom-4 z-50 flex items-center gap-3 rounded-full
                  bg-[#25D366] py-4 pr-5 pl-4 text-white shadow-[0_14px_38px_-10px_rgba(37,211,102,0.65)]
                  transition-all duration-500 ease-out hover:bg-[#1ebe5b] active:scale-95
                  sm:right-6 sm:bottom-6
                  ${show ? "translate-y-0 opacity-100" : "pointer-events-none translate-y-6 opacity-0"}`}
    >
      <WhatsAppIcon className="size-6 shrink-0" />
      <span className="max-w-0 overflow-hidden text-sm leading-none font-semibold whitespace-nowrap transition-all duration-500 group-hover:max-w-40 sm:max-w-40">
        Hacer un pedido
      </span>
    </a>
  );
}
