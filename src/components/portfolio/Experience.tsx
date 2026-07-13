import { motion } from "framer-motion";
import { SectionHeader } from "./shared";
import { Briefcase, Calendar } from "lucide-react";
import { profile } from "@/data/profile";

export default function Experience() {
  return (
    <section id="experience" className="relative py-24 sm:py-32">
      <div className="mx-auto max-w-6xl px-4">
        <SectionHeader
          kicker="Experiência profissional"
          title="Trajetória construída com entrega."
          subtitle="Anos de atuação em tecnologia hospitalar e desenvolvimento de produtos críticos."
        />

        <div className="relative pl-6 sm:pl-10">
          <div className="absolute left-2 sm:left-4 top-0 bottom-0 w-px bg-gradient-to-b from-primary via-primary/40 to-transparent" />

          {profile.experience.map((it, i) => (
            <motion.div
              key={it.company}
              initial={{ opacity: 0, x: -16 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="relative pb-10"
            >
              <motion.span
                initial={{ scale: 0 }}
                whileInView={{ scale: 1 }}
                viewport={{ once: true }}
                className="absolute -left-[1.4rem] sm:-left-[2.2rem] top-2 w-4 h-4 rounded-full bg-gradient-to-br from-primary to-primary-glow shadow-glow"
              />
              <div className="glass-strong rounded-2xl p-6 sm:p-8">
                <div className="flex flex-wrap items-center gap-3 text-sm text-muted-foreground">
                  <span className="inline-flex items-center gap-1.5">
                    <Briefcase size={15} className="text-primary" /> {it.role}
                  </span>
                  <span className="inline-flex items-center gap-1.5">
                    <Calendar size={15} className="text-primary" /> {it.period}
                  </span>
                </div>
                <h3 className="mt-2 text-2xl sm:text-3xl font-display font-semibold">
                  {it.company}
                </h3>
                <ul className="mt-4 grid sm:grid-cols-2 gap-2.5 text-base text-muted-foreground">
                  {it.bullets.map((b) => (
                    <li key={b} className="flex items-start gap-2">
                      <span className="mt-2 w-1.5 h-1.5 rounded-full bg-primary shrink-0" /> {b}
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
