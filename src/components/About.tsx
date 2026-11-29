import { profile } from '../content/profile';
import { asset } from '../lib/util';
import { Reveal } from './Reveal';

export function About() {
  return (
    <div className={`about-grid ${profile.photo ? 'has-photo' : ''}`}>
      <div className="about-text">
        {profile.about.map((p, i) => (
          <Reveal key={i} delay={i * 0.08}>
            <p className={i === 0 ? 'lead' : ''}>{p}</p>
          </Reveal>
        ))}
      </div>

      <div className="about-side">
        {profile.photo && (
          <Reveal className="about-photo">
            <img src={asset(profile.photo)} alt={profile.fullName} loading="lazy" />
          </Reveal>
        )}
        <div className="facts">
          {profile.facts.map((f, i) => (
            <Reveal key={f.label} delay={0.1 + i * 0.06} className="fact card">
              <span className="fact-label mono">{f.label}</span>
              <span className="fact-value">{f.value}</span>
            </Reveal>
          ))}
        </div>
      </div>
    </div>
  );
}
