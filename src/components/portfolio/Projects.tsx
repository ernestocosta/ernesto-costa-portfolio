import { useRef } from "react";
import { motion } from "framer-motion";
import { ExternalLink, Github } from "lucide-react";
import { SectionHeader } from "./shared";
import { profile, type Project } from "@/data/profile";

function ProjectCard({ p, i }: { p: Project; i: number }) {
  const ref = useRef<HTMLDivElement>(null);

  const onMove = (e: React.MouseEvent) => {
    const el = ref.current;
    if (!el) return;
    const r = el.getBoundingClientRect();
    const x = (e.clientX - r.left) / r.width - 0.5;
    const y = (e.clientY - r.top) / r.height - 0.5;
    el.style.transform = `perspective(900px) rotateX(${-y * 5}deg) rotateY(${x * 6}deg) translateZ(0)`;
  };
  const onLeave = () => {
    const el = ref.current;
    if (el) el.style.transform = "perspective(900px) rotateX(0) rotateY(0)";
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 28 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-50px" }}
      transition={{ duration: 0.6, delay: i * 0.06 }}
      onMouseMove={onMove}
      onMouseLeave={onLeave}
      ref={ref}
      className="group relative glass-strong rounded-3xl p-6 sm:p-7 overflow-hidden transition-transform duration-300 will-change-transform"
    >
      <div className={`absolute inset-0 opacity-30 bg-gradient-to-br ${p.accent}`} />
      <div className="absolute -top-24 -right-24 w-64 h-64 rounded-full bg-primary/20 blur-3xl opacity-0 group-hover:opacity-100 transition-opacity duration-500" />

      <div className="relative">
        <div className="flex items-center justify-between">
          <div className="text-sm uppercase tracking-[0.25em] text-primary-glow">
            Projeto · 0{i + 1}
          </div>
          <div className="flex gap-2">
            {p.github && (
              <a
                href={p.github}
                target="_blank"
                rel="noreferrer"
                className="w-9 h-9 grid place-items-center rounded-xl glass hover:bg-white/10 transition"
                aria-label="GitHub"
              >
                <Github size={16} />
              </a>
            )}
            {p.live && (
              <a
                href={p.live}
                target="_blank"
                rel="noreferrer"
                className="w-9 h-9 grid place-items-center rounded-xl glass hover:bg-white/10 transition"
                aria-label="Ver projeto"
              >
                <ExternalLink size={16} />
              </a>
            )}
          </div>
        </div>

        <h3 className="mt-4 text-2xl sm:text-3xl font-display font-semibold">{p.title}</h3>
        <p className="mt-2 text-base sm:text-lg text-muted-foreground">{p.description}</p>

        <div className="mt-5 flex flex-wrap gap-2">
          {p.tech.map((t) => (
            <span key={t} className="text-sm px-3 py-1.5 rounded-md glass text-muted-foreground">
              {t}
            </span>
          ))}
        </div>

        <div className="mt-6 flex gap-2">
          {p.github ? (
            <a
              href={p.github}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1.5 text-base font-medium text-primary-glow hover:text-foreground transition"
            >
              Ver Projeto <ExternalLink size={16} />
            </a>
          ) : (
            <span className="text-base text-muted-foreground">Sob NDA institucional</span>
          )}
        </div>
      </div>
    </motion.div>
  );
}

export default function Projects() {
  return (
    <section id="projects" className="relative py-24 sm:py-32">
      <div className="mx-auto max-w-6xl px-4">
        <SectionHeader
          kicker="Projetos em destaque"
          title="Projetos que estão rodando de verdade."
          subtitle="Soluções desenvolvidas para ambientes reais, utilizadas diariamente por equipes hospitalares e projetadas para oferecer estabilidade, desempenho e confiabilidade."
        />

        <div className="grid md:grid-cols-2 gap-5">
          {profile.projects.map((p, i) => (
            <ProjectCard key={p.title} p={p} i={i} />
          ))}
        </div>
      </div>
    </section>
  );
}