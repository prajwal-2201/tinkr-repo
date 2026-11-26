import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { SERVICES } from '../data/siteData';

gsap.registerPlugin(ScrollTrigger);

export default function CapabilitiesSection() {
  const sectionRef = useRef(null);
  const trackRef = useRef(null);
  const triggerRef = useRef(null);
  const [activeIndex, setActiveIndex] = useState(0);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(
        '.cap-head-reveal',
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
      const trigger = ScrollTrigger.create({
        trigger: trackRef.current,
        start: 'top top+=108',
        end: 'bottom bottom',
        scrub: true,
        onUpdate: (self) => {
          const nextIdx = Math.min(
            SERVICES.length - 1,
            Math.floor(self.progress * SERVICES.length)
          );
          setActiveIndex(nextIdx);
        },
      });
      triggerRef.current = trigger;

      return () => {
        trigger.kill();
        triggerRef.current = null;
      };
    });

    return () => {
      ctx.revert();
      mm.revert();
    };
  }, []);

  const handleSelectClick = (index) => {
    setActiveIndex(index);
    const trigger = triggerRef.current;
    if (trigger && window.innerWidth > 900) {
      const targetProgress = (index + 0.15) / SERVICES.length;
      const targetY = trigger.start + (trigger.end - trigger.start) * targetProgress;
      window.scrollTo({ top: targetY, behavior: 'smooth' });
    }
  };

  const current = SERVICES[activeIndex];

  return (
    <section
      id="capabilities"
      ref={sectionRef}
      className="section section-sticky-host shell"
      data-section="01"
      aria-labelledby="capabilities-title"
    >
      <div ref={trackRef} className="scroll-track-outer">
        <div className="scroll-track-sticky">
          <div className="section-head section-head-compact cap-head-reveal">
            <div className="section-kicker mono">
              <span>01 / What we make</span>
              <span className="kicker-sub">Five core disciplines</span>
            </div>
            <div>
              <h2 id="capabilities-title" className="section-title sticky-title">
                Not deliverables. Working systems.
              </h2>
            </div>
          </div>

          <div className="scroll-hint-bar mono">
            <span>Scroll, hover, or click to inspect capabilities ↓</span>
            <span>
              {current.index} / 0{SERVICES.length}
            </span>
          </div>

          <div className="services-layout">
            <div className="service-list" role="tablist" aria-label="Capabilities">
              {SERVICES.map((service, i) => (
                <button
                  key={service.id}
                  type="button"
                  role="tab"
                  aria-selected={i === activeIndex}
                  className={`service-row ${i === activeIndex ? 'active' : ''}`}
                  onMouseEnter={() => setActiveIndex(i)}
                  onFocus={() => setActiveIndex(i)}
                  onClick={() => handleSelectClick(i)}
                >
                  <span>{service.label}</span>
                  <span className="tab-number mono">{service.index}</span>
                </button>
              ))}
            </div>

            <article className="service-detail" role="tabpanel" aria-live="polite">
              <div className="detail-head mono">
                <span>Capability / {current.index}</span>
                <span>System study ↗</span>
              </div>

              <div className="detail-diagram" aria-hidden="true">
                <span className="diagram-node">{current.diagram[0]}</span>
                <span className="diagram-line" />
                <span className="diagram-node diagram-node-active">{current.diagram[1]}</span>
                <span className="diagram-line" />
                <span className="diagram-node">{current.diagram[2]}</span>
              </div>

              <div>
                <h3>{current.name}</h3>
                <p>{current.description}</p>
                <div className="detail-foot mono">
                  <span>Outcome: {current.outcome}</span>
                  <span>↗</span>
                </div>
              </div>
            </article>
          </div>
        </div>
      </div>
    </section>
  );
}
