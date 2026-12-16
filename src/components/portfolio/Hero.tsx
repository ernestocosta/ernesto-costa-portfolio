import { useEffect, useRef } from "react";
import gsap from "gsap";
import { SplitText } from "gsap/SplitText";
import { ScrambleTextPlugin } from "gsap/ScrambleTextPlugin";
import { ArrowRight, Download, MapPin } from "lucide-react";
import { profile } from "@/data/profile";
import { scrollToSection } from "@/lib/scroll";

gsap.registerPlugin(SplitText, ScrambleTextPlugin);

export default function Hero() {
  const root = useRef<HTMLElement>(null);
  const { hero } = profile;

  useEffect(() => {
    const el = root.current;
    if (!el) return;
    const mm = gsap.matchMedia();

    mm.add(
      {
        motion: "(prefers-reduced-motion: no-preference)",
        fine: "(pointer: fine) and (prefers-reduced-motion: no-preference)",
      },
      (ctx) => {
        const { motion, fine } = ctx.conditions as { motion: boolean; fine: boolean };
        if (!motion) return;

        // Título: cada palavra sobe de dentro de uma máscara (o degradê vai em cada palavra)
        const lead = SplitText.create("[data-title-lead]", {
          type: "words",
          mask: "words",
          tag: "span",
          wordsClass: "text-gradient",
        });
        const accent = SplitText.create("[data-title-accent]", {
          type: "words",
          mask: "words",
          tag: "span",
          wordsClass: "text-gradient-primary",
        });
        const words = [...lead.words, ...accent.words];

        const tl = gsap.timeline({ defaults: { ease: "expo.out" } });
        tl.from(
          "[data-hero-glow]",
          { autoAlpha: 0, scale: 0.6, duration: 1.6, ease: "power2.out" },
          0,
        )
          .from("[data-hero-eyebrow]", { autoAlpha: 0, y: 12, duration: 0.6 }, 0.1)
          .to(
            "[data-scramble]",
            { duration: 1.1, scrambleText: { text: hero.eyebrow, chars: "01<>/_", speed: 0.6 } },
            0.15,
          )
          .from(words, { yPercent: 115, rotate: 4, duration: 1.2, stagger: 0.07 }, 0.2)
          .from("[data-hero-lead]", { autoAlpha: 0, y: 24, filter: "blur(8px)", duration: 1 }, 0.7)
          .from(
            "[data-hero-cta]",
            { autoAlpha: 0, y: 20, scale: 0.94, duration: 0.8, stagger: 0.1 },
            0.85,
          )
          .from("[data-hero-fact]", { autoAlpha: 0, y: 30, duration: 0.9, stagger: 0.12 }, 1)
          .add(() => {
            // Contadores dos números do hero
            gsap.utils.toArray<HTMLElement>("[data-count]").forEach((n) => {
              const end = Number(n.dataset.count);
              const obj = { v: 0 };
              gsap.to(obj, {
                v: end,
                duration: 1.4,
                ease: "power3.out",
                onUpdate: () => {
                  n.textContent = String(Math.round(obj.v));
                },
              });
            });
          }, 1.05);

        const cleanups: (() => void)[] = [() => lead.revert(), () => accent.revert()];

        if (fine) {
          // Luz que segue o mouse dentro do hero
          const spot = el.querySelector<HTMLElement>("[data-hero-spot]");
          if (spot) {
            const xTo = gsap.quickTo(spot, "x", { duration: 0.8, ease: "power3" });
            const yTo = gsap.quickTo(spot, "y", { duration: 0.8, ease: "power3" });
            const onMove = (e: PointerEvent) => {
              const r = el.getBoundingClientRect();
              xTo(e.clientX - r.left - 300);
              yTo(e.clientY - r.top - 300);
            };
            el.addEventListener("pointermove", onMove);
            cleanups.push(() => el.removeEventListener("pointermove", onMove));
          }

          // Botões magnéticos
          el.querySelectorAll<HTMLElement>("[data-magnetic]").forEach((btn) => {
            const bx = gsap.quickTo(btn, "x", { duration: 0.5, ease: "power3" });
            const by = gsap.quickTo(btn, "y", { duration: 0.5, ease: "power3" });
            const move = (e: PointerEvent) => {
              const r = btn.getBoundingClientRect();
              bx((e.clientX - (r.left + r.width / 2)) * 0.3);
              by((e.clientY - (r.top + r.height / 2)) * 0.4);
            };
            const leave = () => {
              bx(0);
              by(0);
            };
            btn.addEventListener("pointermove", move);
            btn.addEventListener("pointerleave", leave);
            cleanups.push(() => {
              btn.removeEventListener("pointermove", move);
              btn.removeEventListener("pointerleave", leave);
            });
          });
        }

        return () => cleanups.forEach((c) => c());
      },
      el,
    );

    return () => mm.revert();
  }, [hero.eyebrow]);

  return (
    <section
      ref={root}
      id="hero"
      className="relative min-h-[100svh] flex items-center pt-28 pb-16 overflow-hidden"
    >
      <div className="absolute inset-0 grid-bg opacity-40 [mask-image:radial-gradient(60%_60%_at_50%_40%,#000,transparent)]" />
      <div
        data-hero-glow
        className="absolute inset-0"
        style={{ background: "var(--gradient-hero)" }}
      />
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
        <div
          data-parallax-layer
          className="aurora aurora-a left-[-10%] top-[5%] h-[45vw] w-[45vw] max-h-[620px] max-w-[620px]"
          style={{ background: "var(--primary)" }}
        />
        <div
          data-parallax-layer
          className="aurora aurora-b right-[-12%] top-[35%] h-[38vw] w-[38vw] max-h-[520px] max-w-[520px] opacity-40"
          style={{ background: "var(--primary-glow)" }}
        />
      </div>
      <div
        data-hero-spot
        aria-hidden="true"
        className="pointer-events-none absolute left-0 top-0 hidden h-[600px] w-[600px] rounded-full opacity-60 blur-3xl [@media(pointer:fine)]:block"
        style={{
          background:
            "radial-gradient(circle, color-mix(in srgb, var(--primary-glow) 28%, transparent), transparent 65%)",
          transform: "translate(40vw, 10vh)",
        }}
      />

      <div data-hero-content className="relative mx-auto w-full max-w-6xl px-4">
        <div
          data-hero-eyebrow
          className="flex flex-wrap items-center gap-x-4 gap-y-2 text-base text-muted-foreground"
        >
          <span data-scramble className="font-mono font-medium text-foreground">
            {hero.eyebrow}
          </span>
          <span className="inline-flex items-center gap-1.5">
            <MapPin size={15} className="text-primary" /> Belém, PA
          </span>
        </div>

        <h1 className="mt-6 max-w-5xl text-[clamp(3rem,8.2vw,7.5rem)] font-semibold leading-[0.95] tracking-[-0.05em]">
          <span data-title-lead className="text-gradient">
            {hero.titleLead}
          </span>{" "}
          <span data-title-accent className="serif-accent text-gradient-primary pr-[0.08em]">
            {hero.titleAccent}
          </span>
        </h1>

        <p
          data-hero-lead
          className="mt-8 max-w-[58ch] text-lg sm:text-xl leading-[1.65] text-muted-foreground"
        >
          {hero.lead}
        </p>

        <div className="mt-9 flex flex-wrap gap-3">
          <a
            data-hero-cta
            data-magnetic
            href="#projects"
            onClick={(e) => {
              e.preventDefault();
              scrollToSection("projects");
            }}
            className="group inline-flex w-full sm:w-auto justify-center items-center gap-2 rounded-xl bg-gradient-to-r from-primary to-primary-glow text-primary-foreground px-7 py-4 text-lg font-medium shadow-glow transition-shadow hover:shadow-[0_0_80px_-10px_var(--primary)] active:scale-[0.98]"
          >
            Ver os projetos
            <ArrowRight size={19} className="transition-transform group-hover:translate-x-1" />
          </a>
          <a
            data-hero-cta
            data-magnetic
            href="/cv/Ernesto-Costa-Full-Stack-Developer-CV.pdf"
            download="Ernesto-Costa-Full-Stack-Developer-CV.pdf"
            className="inline-flex w-full sm:w-auto justify-center items-center gap-2 rounded-xl glass-strong px-7 py-4 text-lg font-medium transition-colors hover:bg-white/10 active:scale-[0.98]"
          >
            <Download size={19} /> Baixar currículo
          </a>
        </div>

        <dl className="mt-14 grid max-w-3xl grid-cols-1 sm:grid-cols-3 gap-px overflow-hidden rounded-2xl border border-white/10 bg-white/10">
          {hero.facts.map((f) => {
            const num = parseInt(f.value, 10);
            const rest = f.value.slice(String(num).length);
            return (
              <div key={f.label} data-hero-fact className="bg-background px-5 py-4">
                <dt className="sr-only">{f.label}</dt>
                <dd>
                  <span className="block font-display text-3xl font-semibold text-gradient-primary">
                    <span data-count={num}>{num}</span>
                    {rest}
                  </span>
                  <span className="mt-1 block text-sm text-muted-foreground">{f.label}</span>
                </dd>
              </div>
            );
          })}
        </dl>
      </div>
    </section>
  );
}
