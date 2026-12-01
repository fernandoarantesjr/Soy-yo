import { generalMessage } from "@/lib/whatsapp";
import { Reveal } from "./Reveal";
import { WhatsAppButton } from "./WhatsAppButton";
import { Laurel } from "./icons";

/**
 * Último empurrão antes do rodapé, com um arco de luz dourada no pé da seção.
 */
export function Cierre() {
  const arc =
    "pointer-events-none absolute -bottom-[280px] left-1/2 h-[540px] w-[1200px] " +
    "max-w-[170vw] -translate-x-1/2 rounded-[50%]";

  return (
    <section className="relative overflow-hidden border-t border-white/8 px-5 py-24 text-center sm:px-8 sm:py-32">
      <div
        aria-hidden="true"
        className={`${arc} bg-[radial-gradient(closest-side,rgba(198,161,91,0.30),rgba(198,161,91,0.14)_38%,rgba(198,161,91,0.04)_68%,transparent)]`}
      />
      <div aria-hidden="true" className={`${arc} border-t border-gold/30`} />

      <Reveal className="relative mx-auto max-w-2xl">
        <Laurel className="mx-auto h-4 w-24 text-gold/60" />
        <h2 className="mt-6 font-display font-extrabold tracking-[-0.04em] text-[clamp(2rem,5.2vw,3.6rem)] leading-[1.03] text-cream text-balance">
          ¿Vamos a elegir la tuya?
        </h2>
        <p className="mx-auto mt-5 max-w-md text-[1.0625rem] leading-relaxed font-light text-cream/65">
          Escribinos y te mostramos modelos, talles y precios al toque. Sin compromiso.
        </p>
        <WhatsAppButton message={generalMessage} className="mt-9">
          Escribinos por WhatsApp
        </WhatsAppButton>
      </Reveal>
    </section>
  );
}
