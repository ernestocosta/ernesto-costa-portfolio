import { motion } from "framer-motion";
import { SectionHeader } from "./shared";
import { Code2, Server, Boxes, Wrench, type LucideIcon } from "lucide-react";
import { profile } from "@/data/profile";

// Ícone exibido para cada grupo de tecnologias, por título.
// Ajuste aqui se adicionar/renomear grupos em `profile.ts`.
const groupIcons: Record<string, LucideIcon> = {
  Frontend: Code2,
  Backend: Server,
  Infraestrutura: Boxes,
  Ferramentas: Wrench,
};

export default function Stack() {
  return (
    <section id="stack" className="relative py-24 sm:py-32">
      <div className="mx-auto max-w-6xl px-4">
        <SectionHeader
          kicker="Stack tecnológica"
          title="Tecnologias consolidadas para soluções robustas."
          subtitle="Desenvolvo aplicações utilizando tecnologias amplamente adotadas pelo mercado, priorizando estabilidade, escalabilidade e facilidade de manutenção em ambientes de produção"
        />

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {profile.stack.map((g, i) => {
            const Icon = groupIcons[g.title] ?? Code2;
            return (
              <motion.div
                key={g.title}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.08, duration: 0.5 }}
                whileHover={{ y: -6 }}
                className="group relative glass-strong rounded-2xl p-6 overflow-hidden"
              >
                <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity bg-gradient-to-br from-primary/15 to-transparent" />
                <div className="relative">
                  <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-primary/30 to-primary-glow/20 grid place-items-center mb-4">
                    <Icon size={22} className="text-primary-glow" />
                  </div>
                  <h3 className="font-display font-semibold text-xl">{g.title}</h3>
                  <ul className="mt-4 space-y-2.5">
                    {g.items.map((it) => (
                      <li
                        key={it}
                        className="flex items-center gap-2 text-base text-muted-foreground group-hover:text-foreground transition-colors"
                      >
                        <span className="w-1.5 h-1.5 rounded-full bg-primary" /> {it}
                      </li>
                    ))}
                  </ul>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}