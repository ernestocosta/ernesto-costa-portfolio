import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ArrowRight, Download } from "lucide-react";
import { profile } from "@/data/profile";
import { scrollToSection } from "@/lib/scroll";

/*
 * Elemento-assinatura: um traço de ECG que liga as quatro etapas do
 * trabalho (banco → API → container → produção). Um pulso corre pela linha
 * sem parar, como num monitor de sinais vitais.
 */
const stages = [
  { x: 60, label: "Oracle Soul MV", note: "prontuário e faturamento" },
  { x: 380, label: "API", note: "Node.js · FastAPI" },
  { x: 700, label: "Docker + Nginx", note: "build e CI/CD" },
  { x: 1020, label: "Produção", note: "servidores do HBP" },
];

// Linha base com um complexo QRS entre cada par de etapas
const ECG =
  "M0 60 L60 60 L170 60 L190 60 L205 34 L220 60 L232 60 L244 92 L258 6 L272 104 L286 60 L300 60 L315 46 L332 60 L380 60 " +
  "L490 60 L510 60 L525 34 L540 60 L552 60 L564 92 L578 6 L592 104 L606 60 L620 60 L635 46 L652 60 L700 60 " +
  "L810 60 L830 60 L845 34 L860 60 L872 60 L884 92 L898 6 L912 104 L926 60 L940 60 L955 46 L972 60 L1020 60 L1080 60";

function Trace() {
  return (
    <div className="relative">
      <svg
        viewBox="0 0 1080 120"
        className="w-full h-auto overflow-visible"
        role="img"
        aria-label="Fluxo do trabalho: Oracle Soul MV, API, Docker e Nginx, produção"
      >
        <path
          data-trace
          d={ECG}
          fill="none"
          stroke="var(--color-foreground)"
          strokeWidth="2"
          strokeLinejoin="round"
          pathLength={2200}
          strokeDasharray="2200"
        />
        <path
          d={ECG}
          fill="none"
          stroke="var(--color-signal)"
          strokeWidth="3.5"
          strokeLinecap="round"
          strokeLinejoin="round"
          pathLength={2200}
          className="ecg-pulse"
          data-pulse
        />
        {stages.map((s) => (
          <g key={s.label} data-node style={{ transformOrigin: `${s.x}px 60px` }}>
            <circle
              cx={s.x}
              cy={60}
              r={9}
              fill="var(--color-background)"
              stroke="var(--color-primary)"
              strokeWidth="2.5"
            />
            <circle cx={s.x} cy={60} r={3.5} fill="var(--color-primary)" />
          </g>
        ))}
      </svg>
      <ol className="mt-4 grid grid-cols-2 gap-y-5 sm:grid-cols-4">
        {stages.map((s, i) => (
          <li key={s.label} data-stage className="min-w-0 pr-3">
            <span className="font-mono text-xs text-primary">0{i + 1}</span>
            <span className="mt-1 block font-display text-lg font-semibold leading-tight">
              {s.label}
            </span>
            <span className="block text-sm text-muted-foreground">{s.note}</span>
          </li>
        ))}
      </ol>
    </div>
  );
}

export default function Hero() {
  const root = useRef<HTMLElement>(null);
  const { hero } = profile;

  useEffect(() => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduce || !root.current) return;
    const ctx = gsap.context(() => {
      const tl = gsap.timeline({ defaults: { ease: "power3.out" } });
      tl.from("[data-line]", { yPercent: 110, duration: 0.9, stagger: 0.09 })
        .from("[data-fade]", { y: 16, autoAlpha: 0, duration: 0.6, stagger: 0.08 }, "-=0.5")
        .fromTo(
          "[data-trace]",
          { strokeDashoffset: 2200 },
          { strokeDashoffset: 0, duration: 1.6, ease: "power2.inOut" },
          "-=0.4",
        )
        .from("[data-pulse]", { autoAlpha: 0, duration: 0.3 }, "-=1.2")
        .from("[data-node]", { scale: 0, duration: 0.45, stagger: 0.28, ease: "back.out(2)" }, "<")
        .from("[data-stage]", { y: 10, autoAlpha: 0, duration: 0.45, stagger: 0.28 }, "<");
    }, root);
    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={root}
      id="hero"
      className="relative flex min-h-[100svh] flex-col justify-center pt-24 pb-12"
    >
      <div className="wrap">
        <p data-fade className="label-mono flex flex-wrap items-center gap-x-3 gap-y-1">
          <span className="text-foreground">{profile.role}</span>
          <span className="h-px w-6 bg-rule" aria-hidden="true" />
          Belém, PA
          <span className="h-px w-6 bg-rule" aria-hidden="true" />
          Aberto a oportunidades
        </p>

        <h1 className="mt-6 text-[clamp(2.75rem,7vw,6.4rem)] font-bold leading-[0.94] tracking-[-0.04em]">
          <span className="block overflow-hidden pb-[0.06em]">
            <span data-line className="block">
              {hero.titleLead}
            </span>
          </span>
          <span className="block overflow-hidden pb-[0.06em]">
            <span data-line className="block text-primary">
              {hero.titleAccent}
            </span>
          </span>
        </h1>

        <div className="mt-8 grid gap-8 lg:grid-cols-[1.25fr_1fr] lg:items-end">
          <p
            data-fade
            className="max-w-xl text-lg sm:text-xl leading-relaxed text-muted-foreground"
          >
            {hero.lead}
          </p>
          <div data-fade className="flex flex-col gap-3 sm:flex-row lg:justify-end">
            <a
              href="#projects"
              onClick={(e) => {
                e.preventDefault();
                scrollToSection("projects");
              }}
              className="group inline-flex min-h-12 items-center justify-center gap-2 rounded-md bg-primary px-6 text-base font-medium text-primary-foreground transition hover:-translate-y-0.5 hover:shadow-[0_10px_24px_-12px_var(--color-primary)] active:translate-y-0 active:scale-[0.98]"
            >
              Ver os projetos
              <ArrowRight size={18} className="transition-transform group-hover:translate-x-1" />
            </a>
            <a
              href="/cv/Ernesto-Costa-Full-Stack-Developer-CV.pdf"
              download="Ernesto-Costa-Full-Stack-Developer-CV.pdf"
              className="inline-flex min-h-12 items-center justify-center gap-2 rounded-md border border-rule px-6 text-base font-medium transition hover:-translate-y-0.5 hover:bg-surface active:translate-y-0 active:scale-[0.98]"
            >
              <Download size={18} /> Baixar currículo
            </a>
          </div>
        </div>

        <div className="mt-10 sm:mt-12">
          <Trace />
        </div>
      </div>
    </section>
  );
}
