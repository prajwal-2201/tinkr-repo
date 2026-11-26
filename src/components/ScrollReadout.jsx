import { useEffect, useState } from 'react';

export default function ScrollReadout() {
  const [sectionCode, setSectionCode] = useState('00');
  const [progress, setProgress] = useState(0);
  const [bob, setBob] = useState(0);

  useEffect(() => {
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let ticking = false;

    const update = () => {
      const sections = document.querySelectorAll('main > section[data-section]');
      const mid = window.innerHeight * 0.45;
      let active = '00';
      sections.forEach((sec) => {
        const rect = sec.getBoundingClientRect();
        if (rect.top <= mid) {
          active = sec.getAttribute('data-section') || active;
        }
      });
      setSectionCode(active);

      const max = document.documentElement.scrollHeight - window.innerHeight;
      setProgress(max > 0 ? Math.min(100, Math.max(0, (window.scrollY / max) * 100)) : 0);

      if (!reduced) {
        setBob(Math.sin(window.scrollY / 240) * 7);
      }
      ticking = false;
    };

    const onScroll = () => {
      if (!ticking) {
        requestAnimationFrame(update);
        ticking = true;
      }
    };

    window.addEventListener('scroll', onScroll, { passive: true });
    update();
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <>
      <img
        className="companion"
        src="/raccoon.jpg"
        alt=""
        aria-hidden="true"
        style={{ transform: `translateY(${bob}px) rotate(-7deg)` }}
      />
      <aside className="scroll-readout mono" aria-label="Scroll progress">
        <span>{sectionCode} / 07</span>
        <span className="readout-track" aria-hidden="true">
          <span style={{ width: `${progress}%` }} />
        </span>
      </aside>
    </>
  );
}
