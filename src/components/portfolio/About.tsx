import { motion } from "framer-motion";
import { Counter, SectionHeader } from "./shared";
import { profile } from "@/data/profile";
import avatar from "@/assets/ernesto-avatar.jpg";

export default function About() {
  const { kicker, bio, stats } = profile.about;

  return (
    <section id="about" className="relative py-24 sm:py-32">
      <div className="mx-auto max-w-6xl px-4">
        <SectionHeader kicker={kicker} />

        {/* Estatísticas — em destaque no topo da seção */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 mb-12">
          {stats.map((s, i) => (
            <motion.div
              key={s.label}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.08 }}
              className="glass rounded-2xl p-4 hover:bg-white/10 transition"
            >
              <div className="text-3xl sm:text-4xl font-bold text-gradient-primary font-display">
                <Counter to={s.value} suffix={s.suffix} />
              </div>
              <div className="mt-1 text-sm text-muted-foreground">{s.label}</div>
            </motion.div>
          ))}
        </div>

        <div className="grid lg:grid-cols-[1fr_1.4fr] gap-10 items-stretch">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="relative h-full min-h-[420px]"
          >
            <div className="absolute -inset-4 rounded-3xl bg-gradient-to-br from-primary/30 to-transparent blur-2xl" />
            <div className="relative h-full glass-strong rounded-3xl p-2 shadow-elegant">
              <img
                src={avatar}
                alt={profile.fullName}
                loading="lazy"
                width={800}
                height={800}
                className="rounded-2xl w-full h-full object-cover"
              />
            </div>
          </motion.div>

          {/* Cada parágrafo da bio é um card com efeito de hover, igual o
              resto do site (Stack, Especialidades...). */}
          <div className="space-y-4">
            {bio.map((paragraph, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, x: 20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="group relative glass-strong rounded-2xl p-5 sm:p-6 overflow-hidden hover:bg-white/10 transition"
              >
                <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity bg-gradient-to-br from-primary/15 to-transparent" />
                <p className={`relative text-muted-foreground ${i === 0 ? "text-xl" : "text-lg"}`}>
                  {paragraph}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}