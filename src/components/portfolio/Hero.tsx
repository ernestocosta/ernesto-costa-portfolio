import { useEffect, useMemo, useRef, useState } from "react";
import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion";
import { ArrowRight, ChevronDown, Mail, Github, Sparkles, Download } from "lucide-react";
import { profile } from "@/data/profile";
import { scrollToSection } from "@/lib/scroll";

function useTyping(words: string[], enabled: boolean) {
  const [i, setI] = useState(0);
  const [text, setText] = useState(enabled ? "" : words[0]);
  const [deleting, setDeleting] = useState(false);

  useEffect(() => {
    if (!enabled) return;
    const current = words[i % words.length];
    const speed = deleting ? 40 : 90;
    const t = setTimeout(() => {
      if (!deleting) {
        const next = current.slice(0, text.length + 1);
        setText(next);
        if (next === current) setTimeout(() => setDeleting(true), 1300);
      } else {
        const next = current.slice(0, text.length - 1);
        setText(next);
        if (next === "") {
          setDeleting(false);
          setI((v) => v + 1);
        }
      }
    }, speed);
    return () => clearTimeout(t);
  }, [text, deleting, i, words, enabled]);

  return text;
}

function Particles({ enabled }: { enabled: boolean }) {
  const dots = useMemo(
    () =>
      Array.from({ length: 28 }, () => ({
        x: Math.random() * 100,
        y: Math.random() * 100,
        d: 3 + Math.random() * 6,
        s: 5 + Math.random() * 6,
        o: 0.15 + Math.random() * 0.3,
      })),
    [],
  );

  if (!enabled) return null;

  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none">
      {dots.map((p, i) => (
        <motion.span
          key={i}
          className="absolute rounded-full bg-primary will-change-transform"
          style={{
            left: `${p.x}%`,
            top: `${p.y}%`,
            width: p.d,
            height: p.d,
            opacity: p.o,
            filter: "blur(1px)",
          }}
          animate={{ y: [0, -16, 0], opacity: [p.o, p.o * 1.3, p.o] }}
          transition={{
            duration: p.s,
            repeat: Infinity,
            ease: "easeInOut",
            delay: i * 0.12,
          }}
        />
      ))}
    </div>
  );
}

export default function Hero() {
  const prefersReducedMotion = useReducedMotion();
  const typed = useTyping(profile.typingRoles, !prefersReducedMotion);
  const sectionRef = useRef<HTMLElement>(null);

  // Efeito de scroll: conforme o usuário rola para baixo e o Hero sai da
  // tela, o conteúdo desaparece suavemente (fade + leve zoom-out) e o fundo
  // se move mais lento que o conteúdo (parallax), dando profundidade.
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start start", "end start"],
  });

  const contentOpacity = useTransform(scrollYProgress, [0, 0.8], [1, 0]);
  const contentY = useTransform(scrollYProgress, [0, 1], [0, -60]);
  const contentScale = useTransform(scrollYProgress, [0, 1], [1, 0.96]);
  const bgY = useTransform(scrollYProgress, [0, 1], [0, 120]);

  const contentStyle = prefersReducedMotion
    ? undefined
    : { opacity: contentOpacity, y: contentY, scale: contentScale };
  const bgStyle = prefersReducedMotion ? undefined : { y: bgY };

  return (
    <section
      id="hero"
      ref={sectionRef}
      className="relative min-h-screen flex items-center pt-28 pb-20 overflow-hidden"
    >
      <motion.div
        style={bgStyle}
        className="absolute inset-0 grid-bg opacity-40 [mask-image:radial-gradient(60%_60%_at_50%_40%,#000,transparent)]"
      />
      <div className="absolute inset-0" style={{ background: "var(--gradient-hero)" }} />
      <Particles enabled={!prefersReducedMotion} />

      <motion.div
        style={contentStyle}
        className="relative mx-auto max-w-4xl px-4 flex flex-col items-center text-center"
      >
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="inline-flex items-center gap-2 rounded-full glass px-4 py-2 text-base text-muted-foreground"
        >
          <Sparkles size={16} className="text-primary" />
          {profile.availabilityBadge}
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.1 }}
          className="mt-6 text-6xl sm:text-7xl lg:text-8xl xl:text-9xl font-bold leading-[1.03] tracking-tight"
        >
          <span className="text-gradient">{profile.firstName}</span>{" "}
          <span className="text-gradient-primary">{profile.lastName}</span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.25 }}
          className="mt-6 text-2xl sm:text-3xl text-muted-foreground"
        >
          {profile.role} <span className="text-foreground">|</span> {profile.subRole}
        </motion.p>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.4 }}
          className="mt-6 font-mono text-lg sm:text-xl text-primary-foreground/90 min-h-8"
        >
          <span className="text-muted-foreground">&gt; </span>
          <span className="text-gradient-primary font-semibold">{typed}</span>
          <span className="ml-0.5 inline-block w-2 h-6 align-middle bg-primary animate-blink" />
        </motion.div>

        <motion.p
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.5 }}
          className="mt-7 max-w-2xl text-xl sm:text-2xl leading-relaxed text-muted-foreground"
        >
          {profile.tagline}
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.65 }}
          className="mt-8 flex flex-wrap justify-center gap-3"
        >
          <a
            href="#projects"
            onClick={(e) => {
              e.preventDefault();
              scrollToSection("projects");
            }}
            className="group inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-primary to-primary-glow px-7 py-4 text-lg font-medium shadow-glow hover:-translate-y-0.5 transition"
          >
            Ver Projetos
            <ArrowRight size={19} className="group-hover:translate-x-1 transition-transform" />
          </a>
          <a
            href="/cv/Ernesto-Costa-Full-Stack-Developer-CV.pdf"
            download="Ernesto-Costa-Full-Stack-Developer-CV.pdf"
            className="inline-flex items-center gap-2 rounded-xl glass-strong px-7 py-4 text-lg font-medium hover:bg-white/10 transition"
          >
            <Download size={19} /> Baixar CV
          </a>
          <a
            href="#contact"
            onClick={(e) => {
              e.preventDefault();
              scrollToSection("contact");
            }}
            className="inline-flex items-center gap-2 rounded-xl glass-strong px-7 py-4 text-lg font-medium hover:bg-white/10 transition"
          >
            <Mail size={19} /> Entrar em Contato
          </a>
          <a
            href={profile.social.github}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-2 rounded-xl glass px-7 py-4 text-lg font-medium hover:bg-white/10 transition"
          >
            <Github size={19} /> GitHub
          </a>
        </motion.div>
      </motion.div>

      {/* Indicador de scroll — convida o usuário a rolar e some naturalmente
          junto com a seção, pois é posicionado dentro do Hero. */}
      <motion.button
        type="button"
        onClick={() => scrollToSection("about")}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.2, duration: 0.6 }}
        aria-label="Rolar para a próxima seção"
        className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 text-muted-foreground hover:text-foreground transition-colors"
      >
        <span className="text-[11px] uppercase tracking-[0.3em]">Scroll</span>
        <motion.span
          animate={prefersReducedMotion ? undefined : { y: [0, 6, 0] }}
          transition={{ duration: 1.6, repeat: Infinity, ease: "easeInOut" }}
        >
          <ChevronDown size={18} />
        </motion.span>
      </motion.button>
    </section>
  );
}
