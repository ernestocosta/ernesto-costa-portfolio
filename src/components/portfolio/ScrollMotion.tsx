import { useEffect } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { SplitText } from "gsap/SplitText";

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
            duration: 1.1,
            ease: "expo.out",
            stagger: 0.1,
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

        return () => splits.forEach((s) => s.revert());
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
