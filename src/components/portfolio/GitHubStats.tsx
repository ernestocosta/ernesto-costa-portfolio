import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { SectionHeader } from "./shared";
import { Github, Users, Code, Star, type LucideIcon } from "lucide-react";
import { profile } from "@/data/profile";

const metricIcons: LucideIcon[] = [Code, Users, Star, Github];

const LANG_COLORS = [
  "from-blue-500 to-cyan-400",
  "from-yellow-400 to-amber-500",
  "from-emerald-500 to-teal-400",
  "from-violet-500 to-fuchsia-400",
  "from-sky-500 to-blue-400",
];

type GhLang = { name: string; pct: number; color: string };

type GhStats = {
  repoCount: number;
  followers: number;
  stars: number;
  years: number;
  langs: GhLang[];
};

type FetchState = "loading" | "ready" | "error";

export default function GitHubStats() {
  const { githubUsername: username, github } = profile.social;
  const [stats, setStats] = useState<GhStats | null>(null);
  const [state, setState] = useState<FetchState>("loading");

  useEffect(() => {
    let cancelled = false;

    async function load() {
      try {
        const [userRes, reposRes] = await Promise.all([
          fetch(`https://api.github.com/users/${username}`),
          fetch(`https://api.github.com/users/${username}/repos?per_page=100&type=owner`),
        ]);

        if (!userRes.ok || !reposRes.ok) throw new Error("github api error");

        const user = await userRes.json();
        const repos: Array<{ language: string | null; stargazers_count: number; fork: boolean }> =
          await reposRes.json();

        const nonForks = repos.filter((r) => !r.fork);
        const stars = nonForks.reduce((sum, r) => sum + (r.stargazers_count || 0), 0);

        const langCount: Record<string, number> = {};
        nonForks.forEach((r) => {
          if (r.language) langCount[r.language] = (langCount[r.language] || 0) + 1;
        });
        const totalWithLang = Object.values(langCount).reduce((a, b) => a + b, 0) || 1;
        const langs: GhLang[] = Object.entries(langCount)
          .sort((a, b) => b[1] - a[1])
          .slice(0, 5)
          .map(([name, count], i) => ({
            name,
            pct: Math.round((count / totalWithLang) * 100),
            color: LANG_COLORS[i % LANG_COLORS.length],
          }));

        const createdYear = new Date(user.created_at).getFullYear();
        const years = Math.max(1, new Date().getFullYear() - createdYear);

        if (!cancelled) {
          setStats({
            repoCount: user.public_repos ?? nonForks.length,
            followers: user.followers ?? 0,
            stars,
            years,
            langs,
          });
          setState("ready");
        }
      } catch {
        if (!cancelled) setState("error");
      }
    }

    load();
    return () => {
      cancelled = true;
    };
  }, [username]);

  const metrics = stats
    ? [
        { label: "Repositórios públicos", value: `${stats.repoCount}` },
        { label: "Seguidores", value: `${stats.followers}` },
        { label: "Stars recebidas", value: `${stats.stars}` },
        { label: "Anos no GitHub", value: `${stats.years}+` },
      ]
    : [];

  return (
    <section id="github" className="relative py-24 sm:py-32">
      <div className="mx-auto max-w-6xl px-4">
        <SectionHeader
          kicker="GitHub stats"
          title="Atividade contínua, código aberto."
          subtitle={`Perfil público @${username} — dados ao vivo, direto da API do GitHub.`}
        />

        <div className="grid lg:grid-cols-[1.2fr_1fr] gap-5">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="glass-strong rounded-3xl p-6 sm:p-8"
          >
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="w-11 h-11 rounded-xl bg-gradient-to-br from-primary to-primary-glow grid place-items-center shadow-glow">
                  <Github size={20} />
                </div>
                <div>
                  <div className="text-sm text-muted-foreground">github.com</div>
                  <div className="font-display font-semibold text-lg">@{username}</div>
                </div>
              </div>
              <a
                href={github}
                target="_blank"
                rel="noreferrer"
                className="text-base text-primary-glow hover:text-foreground transition"
              >
                Abrir perfil →
              </a>
            </div>

            <div className="mt-8 space-y-4">
              <div className="text-sm uppercase tracking-[0.25em] text-muted-foreground">
                Linguagens mais utilizadas
              </div>

              {state === "loading" && (
                <div className="space-y-3">
                  {[0, 1, 2].map((i) => (
                    <div key={i} className="h-2 rounded-full bg-white/5 animate-pulse" />
                  ))}
                </div>
              )}

              {state === "error" && (
                <p className="text-sm text-muted-foreground">
                  Não foi possível carregar os dados agora. Veja direto no{" "}
                  <a href={github} target="_blank" rel="noreferrer" className="text-primary-glow">
                    perfil do GitHub
                  </a>
                  .
                </p>
              )}

              {state === "ready" &&
                stats?.langs.map((l, i) => (
                  <div key={l.name}>
                    <div className="flex justify-between text-base">
                      <span>{l.name}</span>
                      <span className="text-muted-foreground">{l.pct}%</span>
                    </div>
                    <div className="mt-1.5 h-2 rounded-full bg-white/5 overflow-hidden">
                      <motion.div
                        initial={{ width: 0 }}
                        whileInView={{ width: `${l.pct}%` }}
                        viewport={{ once: true }}
                        transition={{ duration: 1, delay: i * 0.1, ease: "easeOut" }}
                        className={`h-full rounded-full bg-gradient-to-r ${l.color}`}
                      />
                    </div>
                  </div>
                ))}
            </div>
          </motion.div>

          <div className="grid grid-cols-2 gap-4">
            {state !== "ready" &&
              [0, 1, 2, 3].map((i) => (
                <div key={i} className="glass-strong rounded-2xl p-5 h-[140px] animate-pulse" />
              ))}

            {state === "ready" &&
              metrics.map((m, i) => {
                const Icon = metricIcons[i % metricIcons.length];
                return (
                  <motion.div
                    key={m.label}
                    initial={{ opacity: 0, scale: 0.95 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    viewport={{ once: true }}
                    transition={{ delay: i * 0.08 }}
                    className="glass-strong rounded-2xl p-5 hover:bg-white/10 transition"
                  >
                    <Icon size={20} className="text-primary-glow" />
                    <div className="mt-4 text-3xl sm:text-4xl font-bold font-display text-gradient-primary">
                      {m.value}
                    </div>
                    <div className="text-sm text-muted-foreground mt-1">{m.label}</div>
                  </motion.div>
                );
              })}
          </div>
        </div>
      </div>
    </section>
  );
}