import { motion } from "framer-motion";
import { SectionHeader } from "./shared";
import { Award } from "lucide-react";
import { profile } from "@/data/profile";

export default function Certifications() {
  return (
    <section id="certifications" className="relative py-24 sm:py-32">
      <div className="mx-auto max-w-6xl px-4">
        <SectionHeader
          kicker="Formação, Certificações & Conquistas"
          title="Credenciais que sustentam a prática."
          subtitle="Formação acadêmica, certificações técnicas e reconhecimentos que comprovam a atuação multidisciplinar."
        />
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {profile.credentials.map((c, i) => (
            <motion.div
              key={c.title}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.05 }}
              whileHover={{ y: -4 }}
              className="group glass-strong rounded-2xl p-5 flex items-center gap-3 hover:bg-white/10 transition"
            >
              <div className="w-11 h-11 rounded-xl bg-gradient-to-br from-primary/30 to-primary-glow/20 grid place-items-center group-hover:scale-110 transition shrink-0">
                <Award size={18} className="text-primary-glow" />
              </div>
              <div>
                <div className="font-medium text-lg leading-snug">{c.title}</div>
                <div className="text-xs uppercase tracking-wider text-muted-foreground">
                  {c.caption}
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}