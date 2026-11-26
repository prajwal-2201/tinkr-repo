import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { PROCESS_STAGES } from '../data/siteData';

gsap.registerPlugin(ScrollTrigger);

export default function ProcessSection() {
  const sectionRef = useRef(null);
  const trackRef = useRef(null);
  const triggerRef = useRef(null);
  const [stageIndex, setStageIndex] = useState(0);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(
        '.process-head-reveal',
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
          const next = Math.min(
            PROCESS_STAGES.length - 1,
            Math.floor(self.progress * PROCESS_STAGES.length)
          );
          setStageIndex(next);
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

  const handleStageClick = (index) => {
    setStageIndex(index);
    const trigger = triggerRef.current;
    if (trigger && window.innerWidth > 900) {
      const targetProgress = (index + 0.15) / PROCESS_STAGES.length;
      const targetY = trigger.start + (trigger.end - trigger.start) * targetProgress;
      window.scrollTo({ top: targetY, behavior: 'smooth' });
    }
  };

  const current = PROCESS_STAGES[stageIndex];

  return (
    <section
      id="process"
      ref={sectionRef}
      className="section section-sticky-host process-section shell"
      data-section="02"
      aria-labelledby="process-title"
    >
      <div ref={trackRef} className="scroll-track-outer">
        <div className="scroll-track-sticky">
          <div className="section-head section-head-compact process-head-reveal">
            <div className="section-kicker mono">
              <span>02 / Engineering process</span>
              <span className="kicker-sub">Five moves, no magic tricks</span>
            </div>
            <div>
              <h2 id="process-title" className="process-heading sticky-process-heading">
                THINK. MAKE. RETHINK.
              </h2>
            </div>
          </div>

          <div className="scroll-hint-bar mono">
            <span>Scroll, hover, or click to inspect each stage ↓</span>
            <span>
              {current.no} / 0{PROCESS_STAGES.length}
            </span>
          </div>

          <div className="process-layout">
            <div className="stage-list" role="tablist" aria-label="Engineering stages">
              {PROCESS_STAGES.map((stage, i) => (
                <button
                  key={stage.no}
                  type="button"
                  role="tab"
                  aria-selected={i === stageIndex}
                  className={`stage-row ${i === stageIndex ? 'active' : ''}`}
                  onMouseEnter={() => setStageIndex(i)}
                  onFocus={() => setStageIndex(i)}
                  onClick={() => handleStageClick(i)}
                >
                  <span className="stage-no mono">{stage.no}</span>
                  <span className="stage-name">{stage.name}</span>
                  <span className="stage-indicator" aria-hidden="true" />
                </button>
              ))}
            </div>

            <div className="process-display" aria-live="polite">
              <span className="mono">{current.code}</span>

              <div className="process-display-body">
                <div>
                  <h3>{current.title}</h3>
                  <p>{current.description}</p>
                </div>

                <div className="diagram" aria-hidden="true">
                  <div
                    className="diagram-ring"
                    style={{
                      transform: `rotate(${current.ringRotate}deg) scale(${current.ringScale})`,
                      borderRadius: current.ringRadius,
                    }}
                  />
                  <div
                    className="diagram-line"
                    style={{
                      transform: `rotate(${current.lineRotate}deg)`,
                    }}
                  />
                </div>
              </div>

              <div className="trade mono">TRADE-OFF / {current.tradeOff}</div>
            </div>
          </div>

          <div className="process-track" aria-hidden="true">
            <span style={{ width: `${((stageIndex + 1) / PROCESS_STAGES.length) * 100}%` }} />
          </div>
        </div>
      </div>
    </section>
  );
}
