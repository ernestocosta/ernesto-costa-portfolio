import { useEffect, useState } from "react";
import { Menu, X } from "lucide-react";
import { profile } from "@/data/profile";
import { scrollToSection } from "@/lib/scroll";

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    let ticking = false;
    const onScroll = () => {
      if (ticking) return;
      ticking = true;
      requestAnimationFrame(() => {
        setScrolled(window.scrollY > 24);
        ticking = false;
      });
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
  }, [open]);

  const go = (id: string) => {
    setOpen(false);
    scrollToSection(id);
  };

  return (
    <header
      className={`fixed top-0 inset-x-0 z-50 transition-[background-color,border-color] duration-300 border-b ${
        scrolled || open
          ? "bg-background/90 backdrop-blur-md border-border"
          : "bg-transparent border-transparent"
      }`}
    >
      <div className="wrap flex h-16 items-center justify-between">
        <button
          onClick={() => go("hero")}
          className="flex items-center gap-2.5 font-display text-lg font-semibold tracking-tight"
        >
          <span className="relative grid h-2.5 w-2.5 place-items-center" aria-hidden="true">
            <span className="absolute h-2.5 w-2.5 rounded-full bg-signal animate-beat" />
            <span className="h-2.5 w-2.5 rounded-full bg-signal" />
          </span>
          {profile.fullName}
        </button>

        <nav className="hidden md:flex items-center gap-7" aria-label="Seções">
          {profile.navLinks.slice(1, -1).map((l) => (
            <button
              key={l.id}
              onClick={() => go(l.id)}
              className="link-draw py-1 text-[15px] text-muted-foreground hover:text-foreground transition-colors"
            >
              {l.label}
            </button>
          ))}
          <button
            onClick={() => go("contact")}
            className="rounded-md bg-foreground px-4 py-2 text-[15px] font-medium text-background transition hover:-translate-y-0.5 active:translate-y-0 active:scale-[0.98]"
          >
            Falar comigo
          </button>
        </nav>

        <button
          onClick={() => setOpen((v) => !v)}
          aria-label={open ? "Fechar menu" : "Abrir menu"}
          aria-expanded={open}
          className="md:hidden grid h-11 w-11 place-items-center rounded-md border border-border"
        >
          {open ? <X size={20} /> : <Menu size={20} />}
        </button>
      </div>

      {open && (
        <nav
          className="md:hidden h-[calc(100svh-4rem)] bg-background wrap pt-6"
          aria-label="Seções"
        >
          {profile.navLinks.map((l) => (
            <button
              key={l.id}
              onClick={() => go(l.id)}
              className="block w-full border-b border-border py-4 text-left font-display text-3xl font-semibold"
            >
              {l.label}
            </button>
          ))}
        </nav>
      )}
    </header>
  );
}
