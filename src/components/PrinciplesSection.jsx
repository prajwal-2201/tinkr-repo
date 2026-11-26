import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { OPERATING_PRINCIPLES } from '../data/siteData';

gsap.registerPlugin(ScrollTrigger);

export default function PrinciplesSection() {
  const sectionRef = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(
        '.principle-reveal',
        { y: 20, opacity: 0.35 },
        {
          y: 0,
          opacity: 1,
          duration: 0.6,
          stagger: 0.08,
          ease: 'power2.out',
          scrollTrigger: {
            trigger: '.principles-grid',
            start: 'top 85%',
            once: true,
          },
        }
      );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="principles"
      ref={sectionRef}
      className="section principles-section shell"
      data-section="04"
      aria-labelledby="principles-title"
    >
      <div className="section-head">
        <span className="section-kicker mono">04 / Operating principles</span>
        <div>
          <h2 id="principles-title" className="section-title">
            A different way
            <br />
            to build together.
          </h2>
          <p className="section-intro">
            The best product decisions happen in the open, with the right people at the table.
          </p>
        </div>
      </div>

      <div className="principles-grid">
        {OPERATING_PRINCIPLES.map((principle) => (
          <article key={principle.kicker} className="principle principle-reveal">
            <span className="mono">{principle.kicker}</span>
            <h3>{principle.title}</h3>
            <p>{principle.body}</p>
          </article>
        ))}
      </div>
    </section>
  );
}
