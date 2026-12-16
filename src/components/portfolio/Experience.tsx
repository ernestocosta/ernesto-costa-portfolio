import { motion } from "framer-motion";
import { SectionHeader } from "./shared";
import { profile } from "@/data/profile";

export default function Experience() {
  return (
    <section id="experience" className="relative py-20 sm:py-28">
      <div className="mx-auto max-w-6xl px-4">
        <SectionHeader
          kicker="Experiência"
          title="Dois anos entregando software em produção."
          subtitle="Desde 2024 no Hospital Beneficente Portuguesa do Pará: do estágio em back-end a full stack responsável pelos sistemas."
        />

        <div data-timeline className="relative pl-6 sm:pl-10">
          <div className="absolute left-2 sm:left-4 top-0 bottom-0 w-px bg-white/10" />
          <div
            data-rail
            className="absolute left-2 sm:left-4 top-0 bottom-0 w-px origin-top bg-gradient-to-b from-primary-glow via-primary to-primary/30"
          />

          {profile.experience.map((it, i) => (
            <motion.div
              key={`${it.company}-${i}`}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.06 }}
              className="relative pb-8"
            >
              <span className="absolute -left-[1.4rem] sm:-left-[2.2rem] top-2 w-4 h-4 rounded-full bg-gradient-to-br from-primary to-primary-glow shadow-glow" />
              <div
                data-spotlight
                className="rounded-2xl border border-white/10 bg-white/[0.03] p-6 sm:p-8"
              >
                <div className="space-y-1">
                  {it.roles.map((r, j) => (
                    <div key={r.role} className="flex flex-wrap items-baseline gap-x-3">
                      <span
                        className={
                          j === 0
                            ? "font-display text-xl sm:text-2xl font-semibold"
                            : "text-base text-muted-foreground"
                        }
                      >
                        {r.role}
                      </span>
                      <span className="font-mono text-sm text-muted-foreground">{r.period}</span>
                    </div>
                  ))}
                </div>
                <div className="mt-1 text-base text-primary-glow">{it.company}</div>
                <ul className="mt-5 grid md:grid-cols-2 gap-x-8 gap-y-2.5 text-base text-muted-foreground">
                  {it.bullets.map((b) => (
                    <li key={b} className="flex items-start gap-2.5">
                      <span className="mt-2.5 w-1.5 h-1.5 rounded-full bg-primary shrink-0" /> {b}
                    </li>
                  ))}
                </ul>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
