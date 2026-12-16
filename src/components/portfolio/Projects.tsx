import { ArrowUpRight, Check } from "lucide-react";
import { SectionHeader } from "./shared";
import ProjectMock from "./ProjectMock";
import { profile, type FeaturedProject, type Project } from "@/data/profile";

function FeaturedCase({ p, i }: { p: FeaturedProject; i: number }) {
  const flip = i % 2 === 1;
  return (
    <article data-case className="grid lg:grid-cols-2 gap-8 lg:gap-14 items-center">
      <div data-case-text className={`min-w-0 ${flip ? "lg:order-2" : ""}`}>
        <div className="flex items-center gap-3 text-sm">
          <span className="font-mono text-primary-glow">0{i + 1}</span>
          <span className="h-px w-8 bg-white/20" />
          <span className="uppercase tracking-[0.2em] text-muted-foreground">{p.area}</span>
        </div>
        <h3 className="mt-3 text-3xl sm:text-4xl font-display font-semibold leading-tight">
          {p.title}
        </h3>
        <p className="mt-4 text-lg text-muted-foreground">{p.problem}</p>

        <ul className="mt-5 space-y-2.5">
          {p.built.map((b) => (
            <li key={b} className="flex gap-3 text-base">
              <Check size={18} className="mt-0.5 shrink-0 text-primary-glow" />
              <span className="text-foreground/90">{b}</span>
            </li>
          ))}
        </ul>

        <div className="mt-6 rounded-xl border border-white/10 bg-white/[0.03] p-4 sm:p-5">
          <p className="font-mono text-xs uppercase tracking-[0.16em] text-primary-glow">
            Decisões técnicas
          </p>
          <ul className="mt-3 space-y-2">
            {p.decisions.map((d) => (
              <li key={d} className="flex gap-3 text-[15px] leading-relaxed text-foreground/85">
                <span className="mt-[0.6em] h-px w-3 shrink-0 bg-primary" aria-hidden="true" />
                {d}
              </li>
            ))}
          </ul>
        </div>

        <p className="mt-5 border-l-2 border-primary pl-4 text-base text-foreground">
          <span className="font-medium text-primary-glow">Resultado: </span>
          {p.outcome}
        </p>

        <div className="mt-5 flex flex-wrap gap-2">
          {p.tech.map((t) => (
            <span
              key={t}
              className="text-sm px-2.5 py-1 rounded-md bg-white/5 border border-white/10 text-muted-foreground"
            >
              {t}
            </span>
          ))}
        </div>

        <div className="mt-6 flex flex-wrap gap-5">
          {p.github && (
            <a
              href={p.github}
              target="_blank"
              rel="noreferrer"
              className="group inline-flex items-center gap-1.5 font-medium text-primary-glow hover:text-foreground transition"
            >
              Ver código no GitHub
              <ArrowUpRight
                size={17}
                className="transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
              />
            </a>
          )}
          {p.live && (
            <a
              href={p.live}
              target="_blank"
              rel="noreferrer"
              className="group inline-flex items-center gap-1.5 font-medium text-primary-glow hover:text-foreground transition"
            >
              Abrir demo
              <ArrowUpRight
                size={17}
                className="transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
              />
            </a>
          )}
        </div>
      </div>

      <div className={`relative min-w-0 ${flip ? "lg:order-1" : ""}`}>
        <div
          data-case-glow
          className="absolute -inset-6 rounded-[2rem] bg-primary/15 blur-3xl"
          aria-hidden="true"
        />
        <div data-case-visual className="relative will-change-transform">
          <div data-case-inner className="transition-transform duration-500 hover:-translate-y-1">
            {p.image ? (
              <img
                src={p.image}
                alt={`Tela do sistema ${p.title}`}
                loading="lazy"
                className="w-full rounded-2xl border border-white/10 shadow-elegant"
              />
            ) : (
              <ProjectMock kind={p.mock} />
            )}
          </div>
        </div>
      </div>
    </article>
  );
}

function ProjectRow({ p }: { p: Project }) {
  const Tag = p.github ? "a" : "div";
  return (
    <Tag
      {...(p.github ? { href: p.github, target: "_blank", rel: "noreferrer" } : {})}
      data-project-row
      data-spotlight
      className="group flex h-full flex-col rounded-2xl border border-white/10 bg-white/[0.03] p-5 transition hover:-translate-y-0.5 hover:border-primary/40 hover:bg-white/[0.06]"
    >
      <div className="flex items-start justify-between gap-3">
        <h4 className="font-display text-lg font-semibold leading-snug">{p.title}</h4>
        {p.github && (
          <ArrowUpRight
            size={18}
            className="mt-1 shrink-0 text-muted-foreground transition group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-primary-glow"
          />
        )}
      </div>
      <p className="mt-2 text-[15px] text-muted-foreground">{p.description}</p>
      <div className="mt-auto pt-4 flex flex-wrap items-center gap-x-3 gap-y-1 font-mono text-xs text-muted-foreground">
        {p.tech.map((t) => (
          <span key={t}>{t}</span>
        ))}
        {p.coauthor && (
          <span className="rounded border border-white/15 px-1.5 py-0.5 font-sans text-[11px]">
            coautoria
          </span>
        )}
      </div>
    </Tag>
  );
}

export default function Projects() {
  return (
    <section id="projects" className="relative py-20 sm:py-28">
      <div className="mx-auto max-w-6xl px-4">
        <SectionHeader
          kicker="Projetos"
          title="Sistemas em produção num hospital de verdade."
          subtitle="Quatro casos do Hospital Beneficente Portuguesa do Pará: o problema, o que construí, as decisões técnicas e o resultado."
        />

        <div className="space-y-20 sm:space-y-28">
          {profile.featured.map((p, i) => (
            <FeaturedCase key={p.title} p={p} i={i} />
          ))}
        </div>

        <div className="mt-24">
          <h3 className="font-display text-2xl sm:text-3xl font-semibold">
            Outros sistemas no GitHub
          </h3>
          <p className="mt-2 text-muted-foreground">
            Código publicado com autorização do hospital, sem segredos nem dados de pacientes.
          </p>
          <div className="mt-8 grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {profile.projects.map((p) => (
              <ProjectRow key={p.title} p={p} />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
