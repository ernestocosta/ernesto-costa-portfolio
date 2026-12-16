import { profile } from "@/data/profile";

/**
 * Faixa infinita com a stack. O movimento é feito em ScrollMotion.tsx:
 * anda sozinha e acelera/inclina conforme a velocidade do scroll.
 */
export default function Marquee() {
  const items = profile.stack.flatMap((g) => g.items);
  const row = (hidden: boolean) => (
    <ul aria-hidden={hidden || undefined} className="flex shrink-0 items-center">
      {items.map((it) => (
        <li key={it} className="flex items-center">
          <span className="px-6 text-3xl sm:text-5xl font-semibold tracking-[-0.04em] text-foreground/85 whitespace-nowrap">
            {it}
          </span>
          <span className="serif-accent text-3xl sm:text-5xl text-primary" aria-hidden="true">
            ✳
          </span>
        </li>
      ))}
    </ul>
  );

  return (
    <section
      aria-label="Tecnologias que uso"
      className="relative overflow-hidden border-y border-white/10 py-8 sm:py-10"
    >
      <div data-marquee className="marquee-track">
        {row(false)}
        {row(true)}
      </div>
      <div className="pointer-events-none absolute inset-y-0 left-0 w-24 bg-gradient-to-r from-background to-transparent" />
      <div className="pointer-events-none absolute inset-y-0 right-0 w-24 bg-gradient-to-l from-background to-transparent" />
    </section>
  );
}
