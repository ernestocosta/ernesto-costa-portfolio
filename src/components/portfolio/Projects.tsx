import { useEffect, useRef, useState } from "react";
import { ArrowUpRight } from "lucide-react";
import { SectionHeader } from "./shared";
import ProjectMock from "./ProjectMock";
import { profile, type FeaturedProject } from "@/data/profile";

function Visual({ p }: { p: FeaturedProject }) {
  return p.image ? (
    <img
      src={p.image}
      alt={`Tela do sistema ${p.title}`}
      loading="lazy"
      className="w-full rounded-2xl border border-white/10"
    />
  ) : (
    <ProjectMock kind={p.mock} />
  );
}

function Case({
  p,
  i,
  setRef,
}: {
  p: FeaturedProject;
  i: number;
  setRef: (el: HTMLElement | null) => void;
}) {
  return (
    <article
      ref={setRef}
      data-index={i}
      className="min-w-0 border-t border-rule py-12 lg:flex lg:min-h-[88svh] lg:flex-col lg:justify-center lg:py-16"
    >
      <p className="label-mono flex items-center gap-3">
        <span className="text-primary">Caso 0{i + 1}</span>
        <span className="h-px w-6 bg-rule" aria-hidden="true" />
        {p.area}
      </p>
      <h3 className="mt-4 text-3xl sm:text-4xl font-semibold leading-[1.08]">{p.title}</h3>

      <div className="mt-7 lg:hidden">
        <Visual p={p} />
      </div>

      <dl className="mt-7 space-y-6">
        <div>
          <dt className="label-mono">Problema</dt>
          <dd className="mt-2 text-lg leading-relaxed text-foreground/90">{p.problem}</dd>
        </div>
        <div>
          <dt className="label-mono">O que construí</dt>
          <dd className="mt-2">
            <ul className="space-y-2.5">
              {p.built.map((b) => (
                <li key={b} className="flex gap-3 leading-relaxed text-foreground/85">
                  <span className="mt-[0.7em] h-px w-3 shrink-0 bg-primary" aria-hidden="true" />
                  {b}
                </li>
              ))}
            </ul>
          </dd>
        </div>
        <div>
          <dt className="label-mono">Resultado</dt>
          <dd className="mt-2 font-display text-xl font-medium leading-snug text-primary">
            {p.outcome}
          </dd>
        </div>
      </dl>

      <div className="mt-7 flex flex-wrap items-center gap-x-4 gap-y-3">
        <span className="font-mono text-xs text-muted-foreground">{p.tech.join(" · ")}</span>
        {p.github && (
          <a
            href={p.github}
            target="_blank"
            rel="noreferrer"
            className="group ml-auto inline-flex min-h-11 items-center gap-1.5 font-medium text-foreground"
          >
            <span className="link-draw">Ver código</span>
            <ArrowUpRight
              size={17}
              className="text-primary transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
            />
          </a>
        )}
      </div>
    </article>
  );
}

function Featured() {
  const [active, setActive] = useState(0);
  const refs = useRef<(HTMLElement | null)[]>([]);

  useEffect(() => {
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) setActive(Number((e.target as HTMLElement).dataset.index));
        });
      },
      { rootMargin: "-45% 0px -45% 0px" },
    );
    refs.current.forEach((el) => el && io.observe(el));
    return () => io.disconnect();
  }, []);

  return (
    <div className="mt-14 grid gap-x-16 lg:grid-cols-[1.1fr_1fr]">
      {/* Tela fixa no desktop: troca conforme o caso que está no meio da tela */}
      <div className="hidden lg:block">
        <div className="sticky top-[calc(50svh-15rem)]">
          <div className="grid items-start">
            {profile.featured.map((p, i) => (
              <div
                key={p.title}
                aria-hidden={active !== i}
                className={`[grid-area:1/1] transition-[opacity,transform] duration-500 ease-out ${active === i ? "opacity-100 translate-y-0" : "pointer-events-none opacity-0 translate-y-3"}`}
              >
                <Visual p={p} />
              </div>
            ))}
          </div>
          <div className="mt-6 flex items-center gap-3 font-mono text-xs text-muted-foreground">
            {profile.featured.map((p, i) => (
              <span key={p.title} className="flex items-center gap-3">
                <span
                  className={`h-0.5 transition-all duration-500 ${
                    active === i ? "w-10 bg-primary" : "w-4 bg-rule"
                  }`}
                />
                <span className={active === i ? "text-foreground" : ""}>0{i + 1}</span>
              </span>
            ))}
          </div>
        </div>
      </div>

      <div className="min-w-0">
        {profile.featured.map((p, i) => (
          <Case key={p.title} p={p} i={i} setRef={(el) => (refs.current[i] = el)} />
        ))}
      </div>
    </div>
  );
}

function OtherSystems() {
  return (
    <section id="more" className="py-24 sm:py-32">
      <div className="wrap">
        <SectionHeader
          index="02"
          kicker="Mais sistemas"
          title="Outros 12 no GitHub."
          subtitle="Código publicado com autorização do hospital, sem segredos nem dados de pacientes."
        />
        <ol className="mt-14 grid border-t border-rule md:grid-cols-2 md:gap-x-16">
          {profile.projects.map((p, i) => (
            <li key={p.title} className="border-b border-rule">
              <a
                href={p.github}
                target="_blank"
                rel="noreferrer"
                className="group grid grid-cols-[2.5rem_1fr_auto] items-baseline gap-x-3 py-6"
              >
                <span className="font-mono text-sm text-muted-foreground">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <span className="min-w-0">
                  <span className="flex flex-wrap items-baseline gap-x-2">
                    <span className="font-display text-xl font-semibold transition-colors group-hover:text-primary">
                      {p.title}
                    </span>
                    {p.coauthor && (
                      <span className="font-mono text-[11px] uppercase tracking-wider text-muted-foreground">
                        coautoria
                      </span>
                    )}
                  </span>
                  <span className="mt-1.5 block text-[15px] leading-relaxed text-muted-foreground">
                    {p.description}
                  </span>
                  <span className="mt-2 block font-mono text-xs text-muted-foreground">
                    {p.tech.join(" · ")}
                  </span>
                </span>
                <ArrowUpRight
                  size={20}
                  aria-hidden="true"
                  className="text-muted-foreground transition group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-primary"
                />
              </a>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

export default function Projects() {
  return (
    <>
      <section id="projects" className="ink py-24 sm:py-32">
        <div className="wrap">
          <SectionHeader
            index="01"
            kicker="Projetos"
            title="Sistemas em produção num hospital de verdade."
            subtitle="Quatro casos do Hospital Beneficente Portuguesa do Pará: o problema, o que construí e o que mudou."
          />
          <Featured />
        </div>
      </section>
      <OtherSystems />
    </>
  );
}
