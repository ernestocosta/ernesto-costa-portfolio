import { motion } from "framer-motion";
import { SectionHeader } from "./shared";
import { profile } from "@/data/profile";
import avatar from "@/assets/ernesto-avatar.jpg";

export default function About() {
  const { kicker, title, bio } = profile.about;

  return (
    <section id="about" className="relative py-20 sm:py-28">
      <div className="mx-auto max-w-6xl px-4">
        <SectionHeader kicker={kicker} title={title} />

        <div className="grid lg:grid-cols-[0.9fr_1.4fr] gap-10 lg:gap-14 items-start">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="relative"
          >
            <div className="absolute -inset-4 rounded-3xl bg-gradient-to-br from-primary/25 to-transparent blur-2xl" />
            <div className="relative overflow-hidden rounded-3xl border border-white/10 shadow-elegant">
              <img
                src={avatar}
                alt={profile.avatarAlt}
                loading="lazy"
                width={800}
                height={800}
                className="aspect-[4/5] w-full object-cover transition-transform duration-700 hover:scale-[1.03]"
              />
            </div>
          </motion.div>

          <div className="space-y-6">
            {bio.map((paragraph, i) => (
              <p
                key={i}
                data-highlight={i === 0 ? "" : undefined}
                className={
                  i === 0
                    ? "text-2xl sm:text-3xl leading-[1.35] tracking-[-0.02em] text-foreground"
                    : "text-lg leading-relaxed text-muted-foreground"
                }
              >
                {paragraph}
              </p>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
