import { motion, useScroll } from 'motion/react';
import { useRef } from 'react';
import { experience } from '../content/experience';
import { Icon } from './Icon';
import { Reveal } from './Reveal';

export function Experience() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start 80%', 'end 60%'] });

  return (
    <div className="timeline" ref={ref}>
      <div className="timeline-rail" aria-hidden>
        <motion.div className="timeline-fill" style={{ scaleY: scrollYProgress }} />
      </div>
      {experience.map((e, i) => (
        <Reveal key={`${e.org}-${i}`} className="timeline-item" delay={0.05}>
          <span className="timeline-node" aria-hidden />
          <div className="card timeline-card">
            <div className="timeline-top">
              <span className="mono accent">{e.period}</span>
              {e.href && (
                <a href={e.href} target="_blank" rel="noreferrer" className="icon-btn small" aria-label={`Open ${e.org}`}>
                  <Icon name="arrow" size={15} />
                </a>
              )}
            </div>
            <h3>
              {e.title} <span className="muted">· {e.org}</span>
            </h3>
            <p className="muted">{e.description}</p>
            {e.tags && (
              <ul className="tags">
                {e.tags.map((t) => (
                  <li key={t} className="tag mono">
                    {t}
                  </li>
                ))}
              </ul>
            )}
          </div>
        </Reveal>
      ))}
    </div>
  );
}
