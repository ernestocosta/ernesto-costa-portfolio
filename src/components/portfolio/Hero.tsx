import { motion, useReducedMotion } from "framer-motion";
import { ArrowRight, Download, MapPin } from "lucide-react";
import { profile } from "@/data/profile";
import { scrollToSection } from "@/lib/scroll";

export default function Hero() {
  const reduce = useReducedMotion();
  const { hero } = profile;

  const enter = (delay: number) =>
    reduce
      ? {}
      : {
          initial: { opacity: 0, y: 18 },
          animate: { opacity: 1, y: 0 },
          transition: { duration: 0.6, delay, ease: [0.22, 1, 0.36, 1] as const },
        };

  return (
    <section
      id="hero"
      className="relative min-h-[100svh] flex items-center pt-28 pb-16 overflow-hidden"
    >
      <div className="absolute inset-0 grid-bg opacity-40 [mask-image:radial-gradient(60%_60%_at_50%_40%,#000,transparent)]" />
      <div className="absolute inset-0" style={{ background: "var(--gradient-hero)" }} />

      <div className="relative mx-auto w-full max-w-6xl px-4">
        <motion.div
          {...enter(0)}
          className="flex flex-wrap items-center gap-x-4 gap-y-2 text-base text-muted-foreground"
        >
          <span className="font-medium text-foreground">{hero.eyebrow}</span>
          <span className="inline-flex items-center gap-1.5">
            <MapPin size={15} className="text-primary" /> Belém, PA
          </span>
        </motion.div>

        <motion.h1
          {...enter(0.08)}
          className="mt-6 max-w-4xl text-5xl sm:text-6xl lg:text-7xl xl:text-8xl font-bold leading-[1.02] tracking-tight"
        >
          <span className="text-gradient">{hero.titleLead}</span>{" "}
          <span className="text-gradient-primary">{hero.titleAccent}</span>
        </motion.h1>

        <motion.p
          {...enter(0.18)}
          className="mt-7 max-w-2xl text-lg sm:text-xl leading-relaxed text-muted-foreground"
        >
          {hero.lead}
        </motion.p>

        <motion.div {...enter(0.28)} className="mt-9 flex flex-wrap gap-3">
          <a
            href="#projects"
            onClick={(e) => {
              e.preventDefault();
              scrollToSection("projects");
            }}
            className="group inline-flex w-full sm:w-auto justify-center items-center gap-2 rounded-xl bg-gradient-to-r from-primary to-primary-glow px-7 py-4 text-lg font-medium shadow-glow transition hover:-translate-y-0.5 active:translate-y-0 active:scale-[0.98]"
          >
            Ver os projetos
            <ArrowRight size={19} className="transition-transform group-hover:translate-x-1" />
          </a>
          <a
            href="/cv/Ernesto-Costa-Full-Stack-Developer-CV.pdf"
            download="Ernesto-Costa-Full-Stack-Developer-CV.pdf"
            className="inline-flex w-full sm:w-auto justify-center items-center gap-2 rounded-xl glass-strong px-7 py-4 text-lg font-medium transition hover:bg-white/10 hover:-translate-y-0.5 active:translate-y-0 active:scale-[0.98]"
          >
            <Download size={19} /> Baixar currículo
          </a>
        </motion.div>

        <motion.dl
          {...enter(0.4)}
          className="mt-14 grid max-w-3xl grid-cols-1 sm:grid-cols-3 gap-px overflow-hidden rounded-2xl border border-white/10 bg-white/10"
        >
          {hero.facts.map((f) => (
            <div key={f.label} className="bg-[oklch(0.17_0.03_256)] px-5 py-4">
              <dt className="sr-only">{f.label}</dt>
              <dd>
                <span className="block font-display text-3xl font-semibold text-gradient-primary">
                  {f.value}
                </span>
                <span className="mt-1 block text-sm text-muted-foreground">{f.label}</span>
              </dd>
            </div>
          ))}
        </motion.dl>
      </div>
    </section>
  );
}
