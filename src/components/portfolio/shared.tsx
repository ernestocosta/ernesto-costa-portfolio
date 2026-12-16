import { useEffect, useRef, useState } from "react";
import { useInView } from "framer-motion";

export function SectionHeader({
  kicker,
  title,
  subtitle,
}: {
  kicker: string;
  title?: string;
  subtitle?: string;
}) {
  return (
    <div className="max-w-2xl mb-12">
      <div
        data-reveal
        className="inline-flex items-center gap-2 rounded-full glass px-3.5 py-1.5 font-mono text-xs uppercase tracking-[0.18em] text-primary"
      >
        <span className="w-1.5 h-1.5 rounded-full bg-primary" /> {kicker}
      </div>
      {title && (
        <h2
          data-reveal-title
          className="mt-5 text-4xl sm:text-5xl lg:text-[4.25rem] font-semibold leading-[1.02] tracking-[-0.045em] text-gradient"
        >
          {title}
        </h2>
      )}
      {subtitle && (
        <p
          data-reveal
          className="mt-5 max-w-[60ch] text-muted-foreground text-lg sm:text-xl leading-relaxed"
        >
          {subtitle}
        </p>
      )}
    </div>
  );
}

export function Counter({ to, suffix = "" }: { to: number; suffix?: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, margin: "-50px" });
  const [n, setN] = useState(0);
  useEffect(() => {
    if (!inView) return;
    const start = performance.now();
    const dur = 1500;
    let raf = 0;
    const tick = (t: number) => {
      const p = Math.min(1, (t - start) / dur);
      setN(Math.floor(to * (1 - Math.pow(1 - p, 3))));
      if (p < 1) raf = requestAnimationFrame(tick);
    };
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
