import { useEffect, useRef } from 'react';
import Lenis from 'lenis';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import SiteHeader from './components/SiteHeader';
import HeroSection from './components/HeroSection';
import CapabilitiesSection from './components/CapabilitiesSection';
import ProcessSection from './components/ProcessSection';
import ManifestoSection from './components/ManifestoSection';
import PrinciplesSection from './components/PrinciplesSection';
import WorkSection from './components/WorkSection';
import LabSection from './components/LabSection';
import ClosingSection from './components/ClosingSection';
import ScrollReadout from './components/ScrollReadout';

gsap.registerPlugin(ScrollTrigger);

export default function App() {
  const lenisRef = useRef(null);

  useEffect(() => {
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduced) return;

    const lenis = new Lenis({
      duration: 1.15,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
    });
    lenisRef.current = lenis;

    lenis.on('scroll', ScrollTrigger.update);

    const tick = (time) => {
      lenis.raf(time * 1000);
    };
    gsap.ticker.add(tick);
    gsap.ticker.lagSmoothing(0);

    document.fonts?.ready?.then(() => {
      ScrollTrigger.refresh();
    });

    return () => {
      gsap.ticker.remove(tick);
      lenis.destroy();
      lenisRef.current = null;
    };
  }, []);

  const handleNavigate = (target) => {
    if (target === '#top') {
      if (lenisRef.current) {
        lenisRef.current.scrollTo(0);
      } else {
        window.scrollTo({ top: 0, behavior: 'smooth' });
      }
      return;
    }

    const el = document.querySelector(target);
    if (!el) return;
    if (lenisRef.current) {
      lenisRef.current.scrollTo(el, { offset: -108 });
    } else {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <>
      <SiteHeader onNavigate={handleNavigate} />
      <main id="top">
        <HeroSection onNavigate={handleNavigate} />
        <CapabilitiesSection />
        <ProcessSection />
        <ManifestoSection />
        <PrinciplesSection />
        <WorkSection />
        <LabSection />
        <ClosingSection />
      </main>
      <footer className="footer shell">
        <span className="mono">© {new Date().getFullYear()} Tinkr Repo</span>
        <span className="mono">Engineering systems &amp; venture laboratory</span>
        <a
          className="mono"
          href="#top"
          onClick={(e) => {
            e.preventDefault();
            handleNavigate('#top');
          }}
        >
          Back to top ↑
        </a>
      </footer>
      <ScrollReadout />
    </>
  );
}
