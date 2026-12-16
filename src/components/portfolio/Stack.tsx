import { motion } from "framer-motion";
import { Database, Users, Cable, Layers } from "lucide-react";
import type { SimpleIcon } from "simple-icons";
import {
  siReact,
  siTypescript,
  siTanstack,
  siVite,
  siTailwindcss,
  siAngular,
  siNodedotjs,
  siExpress,
  siPython,
  siFastapi,
  siPrisma,
  siPostgresql,
  siDocker,
  siNginx,
  siLinux,
  siGitlab,
  siWhatsapp,
} from "simple-icons";
import { SectionHeader } from "./shared";
import { profile } from "@/data/profile";

// Logos reais (simple-icons). Tecnologias sem logo no pacote usam um ícone genérico.
const brand: Record<string, SimpleIcon> = {
  React: siReact,
  TypeScript: siTypescript,
  "TanStack Start": siTanstack,
  Vite: siVite,
  "Tailwind CSS": siTailwindcss,
  Angular: siAngular,
  "Node.js": siNodedotjs,
  Express: siExpress,
  Python: siPython,
  FastAPI: siFastapi,
  Prisma: siPrisma,
  PostgreSQL: siPostgresql,
  Docker: siDocker,
  Nginx: siNginx,
  Linux: siLinux,
  "GitLab CI/CD": siGitlab,
  WhatsApp: siWhatsapp,
};

const generic: Record<string, typeof Database> = {
  "Oracle (Soul MV)": Database,
  "SQL Server (TOTVS RM)": Database,
  Knex: Layers,
  WebSocket: Cable,
  "LDAP / AD": Users,
};

// Logos muito escuros somem no fundo escuro: nesses casos desenha em branco.
function readable(hex: string) {
  const n = parseInt(hex, 16);
  const r = (n >> 16) & 255,
    g = (n >> 8) & 255,
    b = n & 255;
  return 0.2126 * r + 0.7152 * g + 0.0722 * b < 70 ? "#E5E7EB" : `#${hex}`;
}

function TechIcon({ name }: { name: string }) {
  const icon = brand[name];
  if (icon) {
    return (
      <svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true" fill={readable(icon.hex)}>
        <path d={icon.path} />
      </svg>
    );
  }
  const Icon = generic[name] ?? Layers;
  return <Icon size={20} className="text-primary-glow" aria-hidden="true" />;
}

export default function Stack() {
  return (
    <section id="stack" className="relative py-20 sm:py-28">
      <div className="mx-auto max-w-6xl px-4">
        <SectionHeader
          kicker="Stack"
          title="Ferramentas que uso para entregar."
          subtitle="React e TypeScript no front, Node.js e FastAPI no back, PostgreSQL como banco e o Oracle do Soul MV como principal integração."
        />

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {profile.stack.map((g, i) => (
            <motion.div
              key={g.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.06, duration: 0.5 }}
              data-spotlight
              className="rounded-2xl border border-white/10 bg-white/[0.03] p-6"
            >
              <h3 className="font-display font-semibold text-xl">{g.title}</h3>
              <ul className="mt-5 space-y-3">
                {g.items.map((it) => (
                  <li key={it} className="flex items-center gap-3 text-base">
                    <span className="grid h-9 w-9 shrink-0 place-items-center rounded-lg bg-white/[0.06] transition hover:bg-white/10">
                      <TechIcon name={it} />
                    </span>
                    {it}
                  </li>
                ))}
              </ul>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
