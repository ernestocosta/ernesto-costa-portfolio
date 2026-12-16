import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { SectionHeader } from "./shared";
import { profile } from "@/data/profile";

gsap.registerPlugin(ScrollTrigger);

export default function Experience() {
  const root = useRef<HTMLElement>(null);

  // A linha do tempo se desenha conforme a seção passa pela tela
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches || !root.current) return;
    const ctx = gsap.context(() => {
      gsap.fromTo(
        "[data-rail]",
        { scaleY: 0 },
        {
          scaleY: 1,
          ease: "none",
          scrollTrigger: {
            trigger: "[data-timeline]",
            start: "top 70%",
            end: "bottom 60%",
            scrub: 0.6,
          },
        },
      );
    }, root);
    return () => ctx.revert();
  }, []);

  return (
    <section ref={root} id="experience" className="ink py-24 sm:py-32">
      <div className="wrap">
        <SectionHeader
          index="05"
          kicker="Experiência"
          title="Do suporte de TI ao full stack."
          subtitle="Desde 2024 no Hospital Beneficente Portuguesa do Pará; antes, na infraestrutura de TI da CESUPA."
        />

        <div data-timeline className="relative mt-14">
          <div className="absolute left-[5px] top-2 bottom-0 w-px bg-rule" aria-hidden="true" />
          <div
            data-rail
            className="absolute left-[5px] top-2 bottom-0 w-px origin-top bg-primary"
            aria-hidden="true"
          />

          {profile.experience.map((it, i) => (
            <article
              key={`${it.company}-${i}`}
              className="relative grid gap-4 pb-14 pl-10 last:pb-0 md:grid-cols-[16rem_1fr] md:gap-12"
            >
              <span
                className={`absolute left-0 top-2 h-[11px] w-[11px] rounded-full border-2 border-primary ${
                  i === 0 ? "bg-primary" : "bg-background"
                }`}
                aria-hidden="true"
              />
              <div className="min-w-0">
                {it.roles.map((r) => (
                  <p key={r.role} className="font-mono text-sm text-muted-foreground">
                    {r.period}
                  </p>
                ))}
              </div>
              <div className="min-w-0">
                <h3 className="text-2xl sm:text-3xl font-semibold leading-tight">
                  {it.roles[0].role}
                </h3>
                {it.roles.slice(1).map((r) => (
                  <p key={r.role} className="mt-1 text-muted-foreground">
                    antes: {r.role}
                  </p>
                ))}
                <p className="mt-1 text-primary">{it.company}</p>
                <ul className="mt-5 space-y-2.5">
                  {it.bullets.map((b) => (
                    <li key={b} className="flex gap-3 leading-relaxed text-foreground/85">
                      <span
                        className="mt-[0.7em] h-px w-3 shrink-0 bg-primary"
                        aria-hidden="true"
                      />
                      {b}
                    </li>
                  ))}
                </ul>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
