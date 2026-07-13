import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Navbar from "./Navbar";
import Hero from "./Hero";
import About from "./About";
import Stack from "./Stack";
import Projects from "./Projects";
import Experience from "./Experience";
import GitHubStats from "./GitHubStats";
import Certifications from "./Certifications";
import Contact from "./Contact";
import Footer from "./Footer";
import CustomCursor from "./CustomCursor";
import BackgroundDecor from "./BackgroundDecor";
import { profile } from "@/data/profile";

export default function Portfolio() {
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const t = setTimeout(() => setLoading(false), 1100);
    return () => clearTimeout(t);
  }, []);

  return (
    <div className="relative min-h-screen bg-background text-foreground overflow-x-hidden">
      <BackgroundDecor />

      <AnimatePresence>
        {loading && (
          <motion.div
            key="loader"
            initial={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.6 }}
            className="fixed inset-0 z-[100] flex items-center justify-center bg-background"
          >
            <div className="flex flex-col items-center gap-6">
              <motion.div
                initial={{ scale: 0.6, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                transition={{ duration: 0.6, ease: "easeOut" }}
                className="relative"
              >
                <div className="w-20 h-20 rounded-2xl glass-strong flex items-center justify-center text-2xl font-bold text-gradient-primary font-display animate-pulse-glow">
                  {profile.initials}
                </div>
              </motion.div>
              <motion.div className="h-[2px] w-40 overflow-hidden rounded-full bg-white/5">
                <motion.div
                  initial={{ x: "-100%" }}
                  animate={{ x: "100%" }}
                  transition={{ duration: 1.1, ease: "easeInOut" }}
                  className="h-full w-1/2 bg-gradient-to-r from-transparent via-primary to-transparent"
                />
              </motion.div>
              <p className="text-xs uppercase tracking-[0.4em] text-muted-foreground">
                Carregando experiência
              </p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <CustomCursor />
      <Navbar />
      <main>
        <Hero />
        <About />
        <Stack />
        <Projects />
        <Experience />
        <GitHubStats />
        <Certifications />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}