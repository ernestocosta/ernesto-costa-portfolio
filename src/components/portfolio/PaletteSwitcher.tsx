import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { Palette } from "lucide-react";

/**
 * Seletor de paletas — só existe nesta simulação (branch simulacao-paletas).
 * Troca o atributo data-palette do <html>; as cores vêm de styles.css.
 */
const palettes = [
  { id: "esmeralda", name: "Esmeralda", a: "#10B981", b: "#6EE7B7", bg: "#08110F" },
  { id: "oceano", name: "Oceano", a: "#0EA5E9", b: "#67E8F9", bg: "#05111A" },
  { id: "ambar", name: "Âmbar", a: "#F59E0B", b: "#FCD34D", bg: "#110E0A" },
  { id: "coral", name: "Coral", a: "#FB7185", b: "#FDBA74", bg: "#130D0D" },
  { id: "lima", name: "Lima", a: "#84CC16", b: "#D9F99D", bg: "#0C0E09" },
  { id: "azul", name: "Azul (atual)", a: "#2563EB", b: "#60A5FA", bg: "#0F172A" },
] as const;

function current() {
  return document.documentElement.dataset.palette || "esmeralda";
}

export default function PaletteSwitcher() {
  const [active, setActive] = useState("esmeralda");
  const flash = useRef<HTMLDivElement>(null);

  useEffect(() => setActive(current()), []);

  const pick = (id: string, color: string) => {
    if (id === active) return;
    setActive(id);
    try {
      localStorage.setItem("palette", id);
    } catch {
      /* armazenamento indisponível: só não lembra a escolha */
    }
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduce || !flash.current) {
      document.documentElement.dataset.palette = id;
      return;
    }
    // Onda de cor que cobre a tela, troca a paleta e se desfaz
    gsap
      .timeline()
      .set(flash.current, { background: color, clipPath: "circle(0% at 50% 100%)", autoAlpha: 1 })
      .to(flash.current, {
        clipPath: "circle(150% at 50% 100%)",
        duration: 0.55,
        ease: "power3.in",
      })
      .add(() => {
        document.documentElement.dataset.palette = id;
      })
      .to(flash.current, { autoAlpha: 0, duration: 0.5, ease: "power2.out" });
  };

  const name = palettes.find((p) => p.id === active)?.name;

  return (
    <>
      <div
        ref={flash}
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 z-[70] invisible opacity-0"
      />
      <div
        role="radiogroup"
        aria-label="Paleta de cores da simulação"
        className="fixed bottom-4 left-1/2 z-[65] flex -translate-x-1/2 sm:left-auto sm:right-4 sm:translate-x-0 items-center gap-2 rounded-full glass-strong px-3 py-2 shadow-elegant"
      >
        <span className="hidden sm:flex items-center gap-1.5 pl-1 pr-2 text-xs text-muted-foreground">
          <Palette size={14} />
          Simulação · <strong className="font-medium text-foreground">{name}</strong>
        </span>
        {palettes.map((p) => (
          <button
            key={p.id}
            role="radio"
            aria-checked={active === p.id}
            aria-label={`Paleta ${p.name}`}
            title={p.name}
            onClick={() => pick(p.id, p.a)}
            className={`grid h-9 w-9 place-items-center rounded-full transition hover:scale-110 ${
              active === p.id
                ? "outline-2 outline-offset-2 outline-white"
                : "opacity-80 hover:opacity-100"
            }`}
            style={{ background: p.bg }}
          >
            <span
              className="h-5 w-5 rounded-full"
              style={{ background: `linear-gradient(135deg, ${p.a}, ${p.b})` }}
            />
          </button>
        ))}
      </div>
    </>
  );
}
