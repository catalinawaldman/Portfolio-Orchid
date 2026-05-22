import { useEffect } from 'react';
import './index.css';

import MechanicalNav from './components/MechanicalNav';
import Hero from './components/Hero';
import About from './components/About';
import Projects from './components/Projects';
import SkillsConstellation from './components/SkillsConstellation';
import Contact from './components/Contact';
import { useRevealOnScroll } from './hooks/useScrollProgress';

function ScrollRevealInit() {
  useRevealOnScroll(0.12);
  return null;
}

export default function App() {
  // Lenis smooth scroll — graceful: if package missing, still works
  useEffect(() => {
    let lenis;
    import('@studio-freight/lenis').then(({ default: Lenis }) => {
      lenis = new Lenis({ lerp: 0.08, duration: 1.2 });
      const raf = (time) => { lenis.raf(time); requestAnimationFrame(raf); };
      requestAnimationFrame(raf);
    }).catch(() => {});
    return () => lenis?.destroy();
  }, []);

  return (
    <>
      <ScrollRevealInit />
      <MechanicalNav />
      <main>
        <Hero />
        <About />
        <Projects />
        <SkillsConstellation />
        <Contact />
      </main>
    </>
  );
}
