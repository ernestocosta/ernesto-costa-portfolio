import Navbar from "./Navbar";
import Hero from "./Hero";
import About from "./About";
import Stack from "./Stack";
import Projects from "./Projects";
import Experience from "./Experience";
import Certifications from "./Certifications";
import Contact from "./Contact";
import Footer from "./Footer";
import CustomCursor from "./CustomCursor";
import BackgroundDecor from "./BackgroundDecor";
import ScrollMotion from "./ScrollMotion";
import Marquee from "./Marquee";
import PaletteSwitcher from "./PaletteSwitcher";

export default function Portfolio() {
  return (
    <div className="relative min-h-screen bg-background text-foreground overflow-x-hidden">
      <BackgroundDecor />

      <ScrollMotion />
      <div className="grain" aria-hidden="true" />
      <CustomCursor />
      <Navbar />
      <main>
        <Hero />
        <Marquee />
        <Projects />
        <About />
        <Stack />
        <Experience />
        <Certifications />
        <Contact />
      </main>
      <Footer />
      {/* espaço para o seletor de paletas não cobrir o rodapé */}
      <div className="h-20" aria-hidden="true" />
      <PaletteSwitcher />
    </div>
  );
}
