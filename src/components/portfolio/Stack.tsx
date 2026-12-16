import { Database, ShieldCheck, Users, Cable, Layers } from "lucide-react";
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
};

const generic: Record<string, typeof Database> = {
  "Oracle (Soul MV)": Database,
  "SQL Server (TOTVS RM)": Database,
  Knex: Layers,
  WebSocket: Cable,
  Wazuh: ShieldCheck,
  "Active Directory": Users,
};

// Logos muito claros somem no papel: nesses casos desenha em grafite.
function readable(hex: string) {
  const n = parseInt(hex, 16);
  const r = (n >> 16) & 255,
    g = (n >> 8) & 255,
    b = n & 255;
  return 0.2126 * r + 0.7152 * g + 0.0722 * b > 200 ? "#121614" : `#${hex}`;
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
  return <Icon size={20} className="text-primary" aria-hidden="true" />;
}

export default function Stack() {
  return (
    <section id="stack" className="py-24 sm:py-32">
      <div className="wrap">
        <SectionHeader
          index="04"
          kicker="Stack"
          title="Da tela ao container."
          subtitle="O Oracle do Soul MV é a fonte de dados da maioria dos sistemas; o resto é o que uso para levar cada um até produção."
        />

        <div className="mt-14 border-t border-rule">
          {profile.stack.map((g, i) => (
            <div
              key={g.title}
              className="grid gap-5 border-b border-rule py-7 md:grid-cols-[14rem_1fr] md:items-center"
            >
              <h3 className="flex items-baseline gap-3 text-2xl font-semibold">
                <span className="font-mono text-sm font-normal text-primary">L{i + 1}</span>
                {g.title}
              </h3>
              <ul className="flex flex-wrap gap-2.5">
                {g.items.map((it) => (
                  <li
                    key={it}
                    className="inline-flex min-h-11 items-center gap-2.5 rounded-md border border-border bg-background px-3.5 text-[15px] transition hover:-translate-y-0.5 hover:border-rule hover:bg-surface"
                  >
                    <TechIcon name={it} />
                    {it}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
