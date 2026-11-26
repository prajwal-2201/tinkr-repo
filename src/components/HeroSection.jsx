import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export default function HeroSection({ onNavigate }) {
  const heroRef = useRef(null);
  const raccoonScrollRef = useRef(null);
  const raccoonIdleRef = useRef(null);
  const fileOneRef = useRef(null);
  const fileTwoRef = useRef(null);
  const fileThreeRef = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(
        '.hero-stagger',
        { y: 18 },
        {
          y: 0,
          duration: 0.7,
          stagger: 0.08,
          ease: 'power3.out',
          clearProps: 'transform',
        }
      );

      // Gentle idle bounce on the inner image only (never conflicts with scroll wrapper)
      gsap.to(raccoonIdleRef.current, {
        y: -8,
        rotation: -3,
        duration: 1.7,
        repeat: -1,
        yoyo: true,
        ease: 'sine.inOut',
      });

      // Scroll-driven flight: raccoon & files leap upward and outward as you scroll
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: heroRef.current,
          start: 'top top',
          end: 'bottom top',
          scrub: 0.35,
        },
      });

      tl.to(raccoonScrollRef.current, { y: -115, scale: 1.12, rotation: 8, ease: 'none' }, 0)
        .to(fileOneRef.current, { y: -155, x: -58, rotation: -32, ease: 'none' }, 0)
        .to(fileTwoRef.current, { y: -190, x: 46, rotation: 28, ease: 'none' }, 0)
        .to(fileThreeRef.current, { y: -125, x: 68, rotation: 36, ease: 'none' }, 0);
    }, heroRef);

    return () => ctx.revert();
  }, []);

  const handlePointerMove = (e) => {
    if (!raccoonIdleRef.current) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const dx = ((e.clientX - rect.left) / rect.width - 0.5) * 16;
    gsap.to(raccoonIdleRef.current, {
      x: dx,
      duration: 0.45,
      ease: 'power2.out',
      overwrite: 'auto',
    });
  };

  return (
    <section
      id="hero"
      ref={heroRef}
      className="hero shell"
      data-section="00"
      aria-labelledby="hero-title"
      onPointerMove={handlePointerMove}
    >
      <div className="hero-topline mono hero-stagger">
        <span>Engineering systems &amp; venture laboratory</span>
        <span>Independent thinking / Owned outcomes</span>
      </div>

      <div className="hero-main">
        <div>
          <h1 id="hero-title" className="hero-stagger">
            BUILD.
            <span className="outline">BREAK.</span>
            <span>BETTER.</span>
          </h1>
          <p className="hero-copy hero-stagger">
            A software studio, R&amp;D sandbox, and collective of curious builders. We turn
            ambitious, messy ideas into software that actually works.
          </p>
          <div className="hero-actions hero-stagger">
            <a
              className="solid-btn"
              href="#lab"
              onClick={(e) => {
                e.preventDefault();
                onNavigate('#lab');
              }}
            >
              Enter the lab <span aria-hidden="true">↗</span>
            </a>
            <a
              className="text-link"
              href="#capabilities"
              onClick={(e) => {
                e.preventDefault();
                onNavigate('#capabilities');
              }}
            >
              Explore what we build ↘
            </a>
          </div>
        </div>

        <div className="hero-figure hero-stagger">
          <div className="figure-frame">
            <div ref={fileOneRef} className="flying-file file-one mono" aria-hidden="true">
              <span>SPEC_01</span>
            </div>
            <div ref={fileTwoRef} className="flying-file file-two mono" aria-hidden="true">
              <span>SYS.JSON</span>
            </div>
            <div ref={fileThreeRef} className="flying-file file-three mono" aria-hidden="true">
              <span>ARCH_V2</span>
            </div>
            <div ref={raccoonScrollRef} className="raccoon-scroll-wrap">
              <img
                ref={raccoonIdleRef}
                className="hero-raccoon"
                src="/raccoon.jpg"
                alt="Tinkr Repo raccoon jumping with project files"
              />
            </div>
          </div>
          <div className="figure-caption mono">
            <span>Fig. 01 / Curiosity</span>
            <span>Inspect everything ↗</span>
          </div>
        </div>
      </div>

      <div className="hero-bottom mono">
        <span>00 / 07 — Scroll to investigate</span>
        <span>Prototype to learn. Engineer to last.</span>
      </div>
    </section>
  );
}
