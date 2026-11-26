import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { MANIFESTO_ITEMS } from '../data/siteData';

gsap.registerPlugin(ScrollTrigger);

export default function ManifestoSection() {
  const sectionRef = useRef(null);
  const listRef = useRef(null);
  const [activeIndex, setActiveIndex] = useState(0);

  useEffect(() => {
    const ctx = gsap.context(() => {
      ScrollTrigger.create({
        trigger: listRef.current,
        start: 'top 72%',
        end: 'bottom 45%',
        scrub: true,
        onUpdate: (self) => {
          const next = Math.min(
            MANIFESTO_ITEMS.length - 1,
            Math.floor(self.progress * MANIFESTO_ITEMS.length)
          );
          setActiveIndex(next);
        },
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  const handleToggle = (index) => {
    setActiveIndex((prev) => (prev === index ? -1 : index));
  };

  return (
    <section
      id="manifesto"
      ref={sectionRef}
      className="section manifesto"
      data-section="03"
      aria-labelledby="manifesto-title"
    >
      <div className="shell">
        <div className="section-head">
          <span className="section-kicker mono">
            03 / Community + Zero lock-in
            <br />
            The work should make sense to you
          </span>
          <div>
            <h2 id="manifesto-title" className="manifesto-heading">
              NO MYSTERY.
              <br />
              NO HOSTAGE
              <br />
              SITUATIONS.
            </h2>
          </div>
        </div>

        <p className="manifesto-lead">
          Good engineering should leave you <em>more capable</em>, not more dependent. We explain
          the decisions, the costs, and what happens when a system grows.
        </p>

        <div ref={listRef} className="manifesto-list">
          {MANIFESTO_ITEMS.map((item, i) => {
            const isOpen = i === activeIndex;
            return (
              <article
                key={item.index}
                className={`manifesto-item ${isOpen ? 'open' : ''}`}
                onMouseEnter={() => setActiveIndex(i)}
              >
                <button
                  type="button"
                  className="manifesto-trigger"
                  aria-expanded={isOpen}
                  onClick={() => handleToggle(i)}
                >
                  <span className="mono manifesto-num">{item.index}</span>
                  <span className="manifesto-title-text">{item.title}</span>
                  <span className="mono manifesto-plus" aria-hidden="true">
                    {isOpen ? '−' : '+'}
                  </span>
                </button>
                <div className="manifesto-detail">
                  <div className="manifesto-detail-inner">
                    <p>{item.body}</p>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
