import { useEffect } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { SplitText } from "gsap/SplitText";
import Lenis from "lenis";

gsap.registerPlugin(ScrollTrigger, SplitText);

/**
 * Animações ligadas ao scroll da página inteira.
 * Tudo fica dentro de gsap.matchMedia: com "reduzir movimento" ligado,
 * nada é criado e o conteúdo aparece no estado final.
 */
export default function ScrollMotion() {
  useEffect(() => {
    const mm = gsap.matchMedia();

    mm.add(
      {
        motion: "(prefers-reduced-motion: no-preference)",
        desktop: "(min-width: 1024px) and (prefers-reduced-motion: no-preference)",
      },
      (ctx) => {
        const { motion, desktop } = ctx.conditions as { motion: boolean; desktop: boolean };
        if (!motion) return;

        // Rolagem suave (Lenis) sincronizada com o ScrollTrigger
        const lenis = new Lenis({ lerp: 0.085, smoothWheel: true, wheelMultiplier: 0.95 });
        lenis.on("scroll", ScrollTrigger.update);
        const raf = (time: number) => lenis.raf(time * 1000);
        gsap.ticker.add(raf);
        gsap.ticker.lagSmoothing(0);
        // Links internos (#projects etc.) passam pelo Lenis
        const onAnchor = (e: MouseEvent) => {
          const a = (e.target as HTMLElement).closest<HTMLAnchorElement>('a[href^="#"]');
          if (!a) return;
          const id = a.getAttribute("href")!.slice(1);
          const target = id && document.getElementById(id);
          if (target) {
            e.preventDefault();
            lenis.scrollTo(target, { offset: -80, duration: 1.4 });
          }
        };
        document.addEventListener("click", onAnchor, true);

        // Faixa de tecnologias: anda sozinha e reage à velocidade do scroll
        const track = document.querySelector<HTMLElement>("[data-marquee]");
        let marquee: gsap.core.Tween | undefined;
        if (track) {
          marquee = gsap.to(track, { xPercent: -50, duration: 38, ease: "none", repeat: -1 });
          const skew = gsap.quickTo(track, "skewX", { duration: 0.6, ease: "power3" });
          ScrollTrigger.create({
            trigger: track,
            start: "top bottom",
            end: "bottom top",
            onUpdate: (self) => {
              const v = self.getVelocity();
              const speed = 1 + Math.min(Math.abs(v) / 400, 4);
              gsap.to(marquee!, {
                timeScale: v < 0 ? -speed : speed,
                duration: 0.3,
                overwrite: true,
              });
              skew(gsap.utils.clamp(-8, 8, v / -250));
            },
          });
        }

        // Aurora do hero desce mais devagar que o conteúdo
        gsap.utils.toArray<HTMLElement>("[data-parallax-layer]").forEach((layer, i) => {
          gsap.to(layer, {
            yPercent: i % 2 ? 40 : 25,
            ease: "none",
            scrollTrigger: { trigger: "#hero", start: "top top", end: "bottom top", scrub: 1 },
          });
        });

        // Hero se afasta ao rolar: título sobe e some devagar
        gsap.fromTo(
          "[data-hero-content]",
          { y: 0, opacity: 1 },
          {
            y: -120,
            opacity: 0.1,
            ease: "none",
            scrollTrigger: { trigger: "#hero", start: "top top", end: "bottom top", scrub: 1 },
          },
        );

        // "Sobre": o primeiro parágrafo acende palavra por palavra
        const hl: SplitText[] = [];
        gsap.utils.toArray<HTMLElement>("[data-highlight]").forEach((p) => {
          const split = SplitText.create(p, { type: "words" });
          hl.push(split);
          gsap.fromTo(
            split.words,
            { opacity: 0.18 },
            {
              opacity: 1,
              ease: "none",
              stagger: 0.1,
              scrollTrigger: { trigger: p, start: "top 80%", end: "bottom 45%", scrub: 1 },
            },
          );
        });

        // Brilho que segue o mouse nos cards
        const onPointer = (e: PointerEvent) => {
          const card = (e.target as HTMLElement).closest<HTMLElement>("[data-spotlight]");
          if (!card) return;
          const r = card.getBoundingClientRect();
          card.style.setProperty("--mx", `${e.clientX - r.left}px`);
          card.style.setProperty("--my", `${e.clientY - r.top}px`);
        };
        document.addEventListener("pointermove", onPointer, { passive: true });

        // Barra de progresso de leitura no topo
        gsap.to("[data-progress]", {
          scaleX: 1,
          ease: "none",
          scrollTrigger: { start: 0, end: "max", scrub: 0.3 },
        });

        // Títulos das seções: linhas sobem de dentro de uma máscara
        const splits: SplitText[] = [];
        gsap.utils.toArray<HTMLElement>("[data-reveal-title]").forEach((title) => {
          const split = SplitText.create(title, {
            type: "lines",
            mask: "lines",
            linesClass: "split-line",
          });
          splits.push(split);
          gsap.from(split.lines, {
            yPercent: 110,
            rotate: 2,
            filter: "blur(6px)",
            duration: 1.2,
            ease: "expo.out",
            stagger: 0.11,
            scrollTrigger: { trigger: title, start: "top 85%", once: true },
          });
        });

        // Etiquetas e subtítulos
        ScrollTrigger.batch("[data-reveal]", {
          start: "top 88%",
          once: true,
          onEnter: (els) =>
            gsap.fromTo(
              els,
              { autoAlpha: 0, y: 24 },
              { autoAlpha: 1, y: 0, duration: 0.9, ease: "power3.out", stagger: 0.08 },
            ),
        });
        gsap.set("[data-reveal]", { autoAlpha: 0 });

        // Casos em destaque: a tela abre de dentro para fora e ganha parallax
        gsap.utils.toArray<HTMLElement>("[data-case]").forEach((c) => {
          const visual = c.querySelector("[data-case-visual]");
          const inner = c.querySelector("[data-case-inner]");
          const glow = c.querySelector("[data-case-glow]");
          const text = c.querySelectorAll("[data-case-text] > *");

          gsap.fromTo(
            visual,
            { clipPath: "inset(14% 10% 14% 10% round 28px)", scale: 0.92 },
            {
              clipPath: "inset(0% 0% 0% 0% round 16px)",
              scale: 1,
              ease: "none",
              scrollTrigger: { trigger: c, start: "top 90%", end: "top 35%", scrub: 0.6 },
            },
          );
          if (desktop) {
            gsap.fromTo(
              inner,
              { yPercent: 6 },
              {
                yPercent: -6,
                ease: "none",
                scrollTrigger: { trigger: c, start: "top bottom", end: "bottom top", scrub: true },
              },
            );
          }
          gsap.fromTo(
            glow,
            { autoAlpha: 0, scale: 0.7 },
            {
              autoAlpha: 1,
              scale: 1,
              ease: "none",
              scrollTrigger: { trigger: c, start: "top 80%", end: "center center", scrub: true },
            },
          );
          gsap.from(text, {
            autoAlpha: 0,
            x: (i) => (i % 2 ? 20 : -20),
            duration: 0.8,
            ease: "power3.out",
            stagger: 0.07,
            scrollTrigger: { trigger: c, start: "top 75%", once: true },
          });
        });

        // Lista de outros sistemas: entram em ondas
        gsap.set("[data-project-row]", { autoAlpha: 0, y: 40, rotateX: -12 });
        ScrollTrigger.batch("[data-project-row]", {
          start: "top 92%",
          once: true,
          onEnter: (els) =>
            gsap.to(els, {
              autoAlpha: 1,
              y: 0,
              rotateX: 0,
              duration: 0.9,
              ease: "power3.out",
              stagger: 0.08,
              transformPerspective: 800,
            }),
        });

        // Linha do tempo da experiência se desenha com o scroll
        gsap.fromTo(
          "[data-rail]",
          { scaleY: 0 },
          {
            scaleY: 1,
            ease: "none",
            scrollTrigger: {
              trigger: "[data-timeline]",
              start: "top 70%",
              end: "bottom 65%",
              scrub: 0.5,
            },
          },
        );

        // Fontes mudam a quebra de linha: recalcula depois que carregam
        document.fonts?.ready.then(() => ScrollTrigger.refresh());

        return () => {
          splits.forEach((s) => s.revert());
          hl.forEach((s) => s.revert());
          marquee?.kill();
          gsap.ticker.remove(raf);
          document.removeEventListener("click", onAnchor, true);
          document.removeEventListener("pointermove", onPointer);
          lenis.destroy();
        };
      },
    );

    return () => mm.revert();
  }, []);

  return (
    <div
      data-progress
      aria-hidden="true"
      className="fixed left-0 top-0 z-[60] h-[3px] w-full origin-left scale-x-0 bg-gradient-to-r from-primary to-primary-glow"
    />
  );
}
