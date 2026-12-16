import { useEffect, useRef, useState } from "react";
import { useInView } from "framer-motion";

/** Cabeçalho de seção: etiqueta mono numerada + título grande. */
export function SectionHeader({
  index,
  kicker,
  title,
  subtitle,
  className = "",
}: {
  index: string;
  kicker: string;
  title: string;
  subtitle?: string;
  className?: string;
}) {
  return (
    <header className={`max-w-3xl ${className}`}>
      <p className="label-mono flex items-center gap-3">
        <span className="text-primary">{index}</span>
        <span className="h-px w-8 bg-rule" aria-hidden="true" />
        {kicker}
      </p>
      <h2 className="mt-5 text-4xl sm:text-5xl lg:text-6xl font-semibold leading-[1.02]">
        {title}
      </h2>
      {subtitle && (
        <p className="mt-5 max-w-2xl text-lg leading-relaxed text-muted-foreground">{subtitle}</p>
      )}
    </header>
  );
}

export function Counter({ to, suffix = "" }: { to: number; suffix?: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, margin: "-50px" });
  const [n, setN] = useState(to);
  useEffect(() => {
    if (!inView) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const start = performance.now();
    const dur = 1200;
    let raf = 0;
    const tick = (t: number) => {
      const p = Math.min(1, (t - start) / dur);
      setN(Math.round(to * (1 - Math.pow(1 - p, 3))));
      if (p < 1) raf = requestAnimationFrame(tick);
    };
    setN(0);
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [inView, to]);
  return (
    <span ref={ref}>
      {n}
      {suffix}
    </span>
  );
}
