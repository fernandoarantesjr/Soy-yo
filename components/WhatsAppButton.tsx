import { waLink } from "@/lib/whatsapp";
import { WhatsAppIcon } from "./icons";

type Props = {
  message: string;
  children: React.ReactNode;
  variant?: "solid" | "outline" | "quiet";
  className?: string;
  /** Texto que leen los lectores de pantalla, si el botón solo dice "Pedir". */
  srLabel?: string;
};

const base =
  "group/btn relative overflow-hidden inline-flex items-center justify-center gap-2.5 rounded-full font-medium " +
  "transition-all duration-300 ease-out active:scale-[0.98] " +
  "text-[0.9375rem] leading-none";

/** Faixa de luz que atravessa o botão no hover. */
const shine =
  "after:pointer-events-none after:absolute after:inset-y-0 after:left-0 after:w-1/3 after:-skew-x-12 " +
  "after:bg-gradient-to-r after:from-transparent after:via-white/45 after:to-transparent " +
  "after:-translate-x-[220%] after:transition-transform after:duration-[900ms] after:ease-out " +
  "hover:after:translate-x-[420%] motion-reduce:after:hidden";

const variants = {
  solid:
    "bg-gold text-ink px-7 py-4 shadow-[0_0_0_0_rgba(198,161,91,0.45)] " +
    "hover:bg-gold-bright hover:shadow-[0_0_38px_-6px_rgba(198,161,91,0.65)] " +
    shine,
  outline:
    "border border-gold/45 text-gold px-7 py-4 " +
    "hover:border-gold hover:bg-gold/10 hover:text-gold-bright",
  quiet:
    "w-full border border-white/12 bg-white/[0.035] text-cream px-5 py-3.5 " +
    "hover:border-gold/55 hover:bg-gold/10 hover:text-gold-bright",
} as const;

export function WhatsAppButton({
  message,
  children,
  variant = "solid",
  className = "",
  srLabel,
}: Props) {
  return (
    <a
      href={waLink(message)}
      target="_blank"
      rel="noopener noreferrer"
      className={`${base} ${variants[variant]} ${className}`}
    >
      <WhatsAppIcon className="relative size-[1.05em] shrink-0" />
      <span className="relative">{children}</span>
      {srLabel ? <span className="sr-only">{srLabel}</span> : null}
    </a>
  );
}
