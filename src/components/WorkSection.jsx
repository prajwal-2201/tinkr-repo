import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { WORK_ARCHIVE } from '../data/siteData';

gsap.registerPlugin(ScrollTrigger);

export default function WorkSection() {
  const sectionRef = useRef(null);
  const outerRef = useRef(null);
  const trackRef = useRef(null);
  const triggerRef = useRef(null);
  const [selectedIndex, setSelectedIndex] = useState(0);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(
        '.work-head-reveal',
        { y: 26, opacity: 0.15 },
        {
          y: 0,
          opacity: 1,
          duration: 0.65,
          ease: 'power2.out',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top 80%',
            once: true,
          },
        }
      );
    }, sectionRef);

    const mm = gsap.matchMedia();

    mm.add('(min-width: 901px)', () => {
      const track = trackRef.current;
      if (!track) return;

      const getScrollAmount = () => {
        const viewportWidth = track.parentElement ? track.parentElement.clientWidth : window.innerWidth;
        return Math.max(0, track.scrollWidth - viewportWidth + 24);
      };

      const tween = gsap.to(track, {
        x: () => -getScrollAmount(),
        ease: 'none',
        scrollTrigger: {
          trigger: outerRef.current,
          start: 'top top+=108',
          end: 'bottom bottom',
          scrub: 0.4,
          invalidateOnRefresh: true,
          onUpdate: (self) => {
            const idx = Math.min(
              WORK_ARCHIVE.length - 1,
              Math.floor(self.progress * WORK_ARCHIVE.length)
            );
            setSelectedIndex(idx);
          },
        },
      });
      triggerRef.current = tween.scrollTrigger;

      return () => {
        tween.kill();
        triggerRef.current = null;
      };
    });

    return () => {
      ctx.revert();
      mm.revert();
    };
  }, []);

  const handleCardClick = (index) => {
    setSelectedIndex(index);
    const trigger = triggerRef.current;
    if (trigger && window.innerWidth > 900) {
      const targetProgress = index / Math.max(1, WORK_ARCHIVE.length - 1);
      const targetY = trigger.start + (trigger.end - trigger.start) * targetProgress;
      window.scrollTo({ top: targetY, behavior: 'smooth' });
    }
  };

  return (
    <section
      id="work"
      ref={sectionRef}
      className="section section-sticky-host archive"
      data-section="05"
      aria-labelledby="work-title"
    >
      <div className="shell">
        <div ref={outerRef} className="scroll-track-outer">
          <div className="scroll-track-sticky">
            <div className="section-head section-head-compact work-head-reveal">
              <div className="section-kicker mono">
                <span>05 / Selected experiments</span>
                <span className="kicker-sub">Archive / In progress</span>
              </div>
              <div>
                <h2 id="work-title" className="archive-heading sticky-archive-heading">
                  THE WORK IN THE WORK.
                </h2>
                <p className="archive-sub">
                  An honest archive under construction. No invented clients, no borrowed outcomes.
                </p>
              </div>
            </div>

            <div className="scroll-hint-bar mono">
              <span>Scroll, hover, or click to traverse the archive →</span>
              <span>
                0{selectedIndex + 1} / 0{WORK_ARCHIVE.length} ENTRIES
              </span>
            </div>

            <div className="archive-viewport">
              <div ref={trackRef} className="archive-track" aria-label="Experimental archive entries">
                {WORK_ARCHIVE.map((card, i) => (
                  <article
                    key={card.metaLeft}
                    className={`archive-entry ${card.variant} ${i === selectedIndex ? 'is-active' : ''}`}
                    tabIndex={0}
                    onMouseEnter={() => setSelectedIndex(i)}
                    onFocus={() => setSelectedIndex(i)}
                    onClick={() => handleCardClick(i)}
                  >
                    <div className="archive-meta mono">
                      <span>{card.metaLeft}</span>
                      <span>{card.metaRight}</span>
                    </div>
                    <div className="archive-glyph" aria-hidden="true">
                      {card.glyph}
                    </div>
                    <div className="archive-body">
                      <h3>{card.title}</h3>
                      <p>{card.note}</p>
                    </div>
                  </article>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
