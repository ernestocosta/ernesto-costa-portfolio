/**
 * Telas ilustrativas dos projetos em destaque, desenhadas em HTML/CSS.
 *
 * Aparecem enquanto o projeto não tem um print real (campo `image` em
 * profile.ts). Todos os dados aqui são fictícios — nenhum paciente real.
 */
import type { MockKind } from "@/data/profile";

function Frame({ url, children }: { url: string; children: React.ReactNode }) {
  return (
    <div className="rounded-2xl border border-white/10 bg-[#0d1110] shadow-[0_30px_80px_-30px_rgb(0_0_0_/_0.7)] overflow-hidden">
      <div className="flex items-center gap-2 px-4 py-2.5 border-b border-white/10 bg-white/[0.03]">
        <span className="w-2.5 h-2.5 rounded-full bg-white/15" />
        <span className="w-2.5 h-2.5 rounded-full bg-white/15" />
        <span className="w-2.5 h-2.5 rounded-full bg-white/15" />
        <span className="ml-3 truncate rounded-md bg-white/5 px-3 py-1 font-mono text-[11px] text-muted-foreground">
          {url}
        </span>
      </div>
      <div className="p-4 sm:p-5 text-[13px]">{children}</div>
    </div>
  );
}

const risk = {
  red: "bg-red-500/15 text-red-300 border-red-400/30",
  yellow: "bg-amber-400/15 text-amber-200 border-amber-300/30",
  green: "bg-emerald-500/15 text-emerald-300 border-emerald-400/30",
};

function EproMock() {
  const rows = [
    {
      at: "Atend. 00104",
      sym: "Febre 38,6 °C · calafrios",
      level: "red" as const,
      label: "Vermelho",
    },
    {
      at: "Atend. 00117",
      sym: "Náusea · 3 episódios de vômito",
      level: "yellow" as const,
      label: "Amarelo",
    },
    { at: "Atend. 00125", sym: "Fadiga leve", level: "green" as const, label: "Verde" },
    {
      at: "Atend. 00131",
      sym: "Diarreia · 4 vezes no dia",
      level: "yellow" as const,
      label: "Amarelo",
    },
  ];
  return (
    <Frame url="demo.local/epro/alertas">
      <div className="flex items-center justify-between">
        <div className="font-display text-base font-semibold">Alertas da enfermagem</div>
        <div className="flex gap-1.5 text-[11px]">
          <span className={`whitespace-nowrap rounded-full border px-2 py-0.5 ${risk.red}`}>
            1 vermelho
          </span>
          <span className={`whitespace-nowrap rounded-full border px-2 py-0.5 ${risk.yellow}`}>
            2 amarelos
          </span>
        </div>
      </div>
      <div className="mt-4 space-y-2">
        {rows.map((r) => (
          <div
            key={r.at}
            className="flex items-center justify-between gap-3 rounded-xl border border-white/8 bg-white/[0.03] px-3 py-2.5"
          >
            <div className="min-w-0">
              <div className="font-mono text-[11px] text-muted-foreground">{r.at} · D+2 pós-QT</div>
              <div className="truncate">{r.sym}</div>
            </div>
            <span className={`shrink-0 rounded-md border px-2 py-0.5 text-[11px] ${risk[r.level]}`}>
              {r.label}
            </span>
          </div>
        ))}
      </div>
    </Frame>
  );
}

function PlantaoMock() {
  const tabs = ["Avaliação clínica", "Pele · dieta · dispositivos", "Segurança", "Pendências"];
  const fields = [
    { k: "Dieta", v: "Branda · via oral", src: "Prescrição" },
    { k: "Dispositivos", v: "AVP em MSE · SVD", src: "SBAR" },
    { k: "NEWS", v: "3 · risco baixo", src: "SBAR" },
    { k: "Risco de queda", v: "Morse 45 · alto", src: "SBAR" },
  ];
  return (
    <Frame url="demo.local/plantao/unidade-b/leito-07">
      <div className="flex items-center justify-between">
        <div>
          <div className="font-mono text-[11px] text-muted-foreground">Leito 07 · Atend. 00321</div>
          <div className="font-display text-base font-semibold">
            Passagem de plantão · FOR_GEF.02
          </div>
        </div>
        <span className="rounded-md bg-primary/20 px-2 py-0.5 text-[11px] text-primary-glow">
          Turno noite
        </span>
      </div>
      <div className="mt-3 flex gap-1 overflow-hidden">
        {tabs.map((t, i) => (
          <span
            key={t}
            className={`whitespace-nowrap rounded-md px-2.5 py-1 text-[11px] ${
              i === 1 ? "bg-white/10 text-foreground" : "text-muted-foreground"
            }`}
          >
            {t}
          </span>
        ))}
      </div>
      <div className="mt-3 grid grid-cols-2 gap-2">
        {fields.map((f) => (
          <div key={f.k} className="rounded-xl border border-white/8 bg-white/[0.03] p-2.5">
            <div className="flex items-center justify-between text-[11px] text-muted-foreground">
              {f.k}
              <span className="rounded bg-emerald-500/15 px-1.5 text-emerald-300">do {f.src}</span>
            </div>
            <div className="mt-1">{f.v}</div>
          </div>
        ))}
      </div>
    </Frame>
  );
}

function FarmaciaMock() {
  const rows = [
    { atb: "Meropenem 1 g", int: "8/8 h", setor: "UTI Adulto", d: "D5 de 7" },
    { atb: "Vancomicina 1 g", int: "12/12 h", setor: "Clínica Médica", d: "D3 de 10" },
    { atb: "Ceftriaxona 2 g", int: "24/24 h", setor: "Cirúrgica", d: "D2 de 7" },
    { atb: "Piperacilina + Tazobactam", int: "6/6 h", setor: "UTI Adulto", d: "D6 de 14" },
  ];
  return (
    <Frame url="demo.local/farmacia/antimicrobianos">
      <div className="flex items-center justify-between">
        <div className="font-display text-base font-semibold">Antimicrobianos em uso</div>
        <div className="flex gap-1.5 text-[11px] text-muted-foreground">
          <span className="rounded-md border border-white/10 px-2 py-0.5">PDF</span>
          <span className="rounded-md border border-white/10 px-2 py-0.5">Excel</span>
        </div>
      </div>
      <div className="mt-4 overflow-hidden rounded-xl border border-white/8">
        <div className="grid grid-cols-[1.6fr_0.7fr_1fr_0.7fr] bg-white/[0.04] px-3 py-2 text-[11px] text-muted-foreground">
          <span>Antimicrobiano</span>
          <span>Intervalo</span>
          <span>Setor</span>
          <span>Dia</span>
        </div>
        {rows.map((r) => (
          <div
            key={r.atb}
            className="grid grid-cols-[1.6fr_0.7fr_1fr_0.7fr] border-t border-white/8 px-3 py-2"
          >
            <span className="truncate">{r.atb}</span>
            <span className="font-mono text-muted-foreground">{r.int}</span>
            <span className="truncate text-muted-foreground">{r.setor}</span>
            <span className="font-mono text-primary-glow">{r.d}</span>
          </div>
        ))}
      </div>
    </Frame>
  );
}

function MonitorMock() {
  const svcs = [
    { n: "app-alpha-api", mem: 78, st: "running" },
    { n: "app-beta-web", mem: 41, st: "running" },
    { n: "app-gamma-api", mem: 33, st: "running" },
    { n: "app-delta-worker", mem: 0, st: "OOMKilled" },
  ];
  const bars = [32, 38, 35, 44, 52, 49, 61, 58, 66, 72, 69, 78];
  return (
    <Frame url="demo.local/monitor/servicos">
      <div className="grid grid-cols-4 gap-2">
        {[
          ["CPU", "62%"],
          ["RAM", "1,6 / 1,9 GB"],
          ["Swap", "41%"],
          ["Disco", "58%"],
        ].map(([k, v]) => (
          <div key={k} className="rounded-xl border border-white/8 bg-white/[0.03] p-2">
            <div className="text-[11px] text-muted-foreground">{k}</div>
            <div className="mt-0.5 font-mono text-[12px]">{v}</div>
          </div>
        ))}
      </div>
      <div className="mt-3 flex h-14 items-end gap-1 rounded-xl border border-white/8 bg-white/[0.03] p-2">
        {bars.map((h, i) => (
          <span key={i} className="flex-1 rounded-sm bg-primary/60" style={{ height: `${h}%` }} />
        ))}
      </div>
      <div className="mt-3 space-y-1.5">
        {svcs.map((s) => (
          <div key={s.n} className="flex items-center gap-3 font-mono text-[12px]">
            <span
              className={`w-2 h-2 rounded-full ${s.st === "running" ? "bg-emerald-400" : "bg-red-400"}`}
            />
            <span className="w-36 truncate">{s.n}</span>
            <span className="h-1.5 flex-1 rounded-full bg-white/10 overflow-hidden">
              <span
                className="block h-full rounded-full bg-primary-glow"
                style={{ width: `${s.mem}%` }}
              />
            </span>
            <span className={s.st === "running" ? "text-muted-foreground" : "text-red-300"}>
              {s.st === "running" ? `${s.mem}%` : s.st}
            </span>
          </div>
        ))}
      </div>
    </Frame>
  );
}

export default function ProjectMock({ kind }: { kind: MockKind }) {
  switch (kind) {
    case "epro":
      return <EproMock />;
    case "plantao":
      return <PlantaoMock />;
    case "farmacia":
      return <FarmaciaMock />;
    case "monitor":
      return <MonitorMock />;
  }
}
