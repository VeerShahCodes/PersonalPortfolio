import { skills } from '../content/skills';
import { Icon } from './Icon';
import { trackPointer } from './Projects';
import { Reveal } from './Reveal';

/** Infinite ticker of every skill, like a machine's status tape. */
function Ticker() {
  const all = skills.flatMap((g) => g.skills.map((s) => s.name));
  const row = [...all, ...all];
  return (
    <div className="ticker" aria-hidden>
      <div className="ticker-track">
        {row.map((s, i) => (
          <span key={i} className="ticker-item">
            {s} <span className="accent">✦</span>
          </span>
        ))}
      </div>
    </div>
  );
}

export function Skills() {
  return (
    <>
      <div className="skills-grid">
        {skills.map((g, i) => (
          <Reveal key={g.title} delay={(i % 2) * 0.08} className="skill-card card spotlight" onPointerMove={trackPointer}>
            <div className="skill-head">
              <span className="skill-icon">
                <Icon name={g.icon} size={22} />
              </span>
              <span className="mono muted skill-count">{String(g.skills.length).padStart(2, '0')}</span>
            </div>
            <h3>{g.title}</h3>
            <p className="muted">{g.blurb}</p>
            <ul className="skill-list">
              {g.skills.map((s) => (
                <li key={s.name} className={`skill ${s.level === 'learning' ? 'is-learning' : ''}`}>
                  {s.name}
                  {s.level === 'learning' && <span className="learning mono">learning</span>}
                </li>
              ))}
            </ul>
          </Reveal>
        ))}
      </div>
      <Ticker />
    </>
  );
}
