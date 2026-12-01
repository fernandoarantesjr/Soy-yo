const words = [
  "Hecho en Paraguay",
  "Diseños exclusivos",
  "Encarnación · Itapúa",
  "Rohayhu Paraguay",
  "La Perla del Sur",
  "Artesanía local",
];

export function Marquee() {
  return (
    <div
      className="relative overflow-hidden border-y border-gold/15 bg-gold/[0.035] py-4"
      aria-hidden="true"
    >
      {/* Se apaga en los costados, para que no corte seco */}
      <div className="pointer-events-none absolute inset-y-0 left-0 z-10 w-16 bg-gradient-to-r from-ink via-ink/70 to-transparent sm:w-28" />
      <div className="pointer-events-none absolute inset-y-0 right-0 z-10 w-16 bg-gradient-to-l from-ink via-ink/70 to-transparent sm:w-28" />

      <div className="flex w-max animate-marquee hover:[animation-play-state:paused] motion-reduce:animate-none">
        {[0, 1].map((copy) => (
          <div key={copy} className="flex shrink-0 items-center">
            {words.map((w) => (
              <span key={w} className="flex items-center">
                <span className="eyebrow px-6 text-gold/80 sm:px-9">{w}</span>
                <span className="size-1 rotate-45 bg-gold/45" />
              </span>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}
