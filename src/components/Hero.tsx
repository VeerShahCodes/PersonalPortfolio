import { AnimatePresence, motion } from 'motion/react';
import { lazy, Suspense, useEffect, useRef, useState } from 'react';
import { links } from '../content/links';
import { profile } from '../content/profile';
import { sections } from '../content/sections';
import { theme } from '../content/theme';
import { scrollToId } from '../lib/scroll';
import { asset } from '../lib/util';
import { Icon } from './Icon';
import { ModelViewer } from './ProjectModal';

const HeroGears = lazy(() => import('./HeroGears'));

const ease = [0.22, 1, 0.36, 1] as const;

function RotatingWord() {
  const words = profile.rotatingWords;
  const [i, setI] = useState(0);
  useEffect(() => {
    if (words.length < 2) return;
    const t = setInterval(() => setI((n) => (n + 1) % words.length), 2400);
    return () => clearInterval(t);
  }, [words.length]);
  return (
    <span className="rotator">
      <AnimatePresence mode="wait">
        <motion.span
          key={words[i]}
          className="rotator-word"
          initial={{ y: '0.6em', opacity: 0, filter: 'blur(6px)' }}
          animate={{ y: 0, opacity: 1, filter: 'blur(0px)' }}
          exit={{ y: '-0.6em', opacity: 0, filter: 'blur(6px)' }}
          transition={{ duration: 0.45, ease }}
        >
          {words[i]}
        </motion.span>
      </AnimatePresence>
    </span>
  );
}

/** CAD-style X/Y readout that tracks the cursor over the viewport. */
function Coords({ target }: { target: React.RefObject<HTMLDivElement | null> }) {
  const [xy, setXy] = useState({ x: 0, y: 0 });
  useEffect(() => {
    const el = target.current;
    if (!el) return;
    const onMove = (e: PointerEvent) => {
      const r = el.getBoundingClientRect();
      setXy({ x: Math.round(e.clientX - r.left), y: Math.round(e.clientY - r.top) });
    };
    el.addEventListener('pointermove', onMove);
    return () => el.removeEventListener('pointermove', onMove);
  }, [target]);
  const f = (n: number) => String(Math.max(0, n)).padStart(4, '0');
  return (
    <span className="mono">
      X {f(xy.x)} &nbsp;Y {f(xy.y)}
    </span>
  );
}

const box = theme.heroBox;

/**
 * Placeholder for the hero box: an isometric wireframe that sketches itself
 * like a CAD part being drawn, with a "coming soon" message.
 */
function ComingSoonPanel() {
  const { title, text, tag } = box.comingSoon;
  // Isometric box: top face, then the three visible vertical edges, then bottom edges.
  const lines = [
    'M100 30 L160 64 L100 98 L40 64 Z',
    'M40 64 L40 132',
    'M100 98 L100 166',
    'M160 64 L160 132',
    'M40 132 L100 166 L160 132',
  ];
  return (
    <div className="coming-soon">
      <svg className="cs-sketch" viewBox="0 0 200 200" aria-hidden>
        <g className="cs-construction">
          <circle cx="100" cy="98" r="86" />
          <line x1="100" y1="4" x2="100" y2="192" />
          <line x1="10" y1="98" x2="190" y2="98" />
        </g>
        {lines.map((d, i) => (
          <path key={i} d={d} className="cs-edge" pathLength={1} style={{ animationDelay: `${i * 0.35}s` }} />
        ))}
        {/* A dimension whose value is still "?" — the design isn't done yet. */}
        <g className="cs-dim">
          <line x1="178" y1="64" x2="178" y2="132" />
          <line x1="170" y1="64" x2="186" y2="64" />
          <line x1="170" y1="132" x2="186" y2="132" />
          <text x="186" y="102">?</text>
        </g>
        <circle cx="100" cy="98" r="3" className="cs-origin" />
      </svg>
      <div className="cs-copy">
        <h3>{title}</h3>
        <p>{text}</p>
        {tag && (
          <span className="chip mono cs-tag">
            <span className="status-dot cs-dot" /> {tag}
          </span>
        )}
      </div>
    </div>
  );
}

export function Hero() {
  const primary = links.filter((l) => l.primary);
  const viewportRef = useRef<HTMLDivElement>(null);
  const letters = Array.from(profile.firstName);

  return (
    <section id="top" className="hero">
      <div className="container hero-grid">
        <div className="hero-copy">
          <motion.p
            className="eyebrow mono"
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3, ease }}
          >
            <span className="eyebrow-bracket">[</span> {profile.eyebrow} <span className="eyebrow-bracket">]</span>
          </motion.p>

          <h1 className="hero-title">
            <motion.span
              className="hero-hi"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.4, ease }}
            >
              Hi, I&apos;m{' '}
            </motion.span>
            <span className="hero-name" aria-label={profile.firstName}>
              {letters.map((ch, i) => (
                <motion.span
                  key={i}
                  aria-hidden
                  initial={{ opacity: 0, y: '0.5em', rotateX: -80 }}
                  animate={{ opacity: 1, y: 0, rotateX: 0 }}
                  transition={{ duration: 0.8, delay: 0.55 + i * 0.07, ease }}
                >
                  {ch}
                </motion.span>
              ))}
              <motion.span
                className="accent"
                initial={{ opacity: 0, scale: 0 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ type: 'spring', delay: 0.6 + letters.length * 0.07, stiffness: 500, damping: 18 }}
              >
                .
              </motion.span>
            </span>
          </h1>

          <motion.p
            className="hero-line"
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.9, ease }}
          >
            I design &amp; build <RotatingWord />
          </motion.p>

          <motion.p
            className="hero-tagline"
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 1.0, ease }}
          >
            {profile.tagline}
          </motion.p>

          <motion.div
            className="hero-actions"
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 1.1, ease }}
          >
            <button className="btn btn-primary" onClick={() => scrollToId('projects')}>
              View my work <Icon name="arrowRight" size={16} />
            </button>
            <button className="btn btn-ghost" onClick={() => scrollToId('contact')}>
              Get in touch
            </button>
            {profile.resume && (
              <a className="btn btn-ghost" href={asset(profile.resume)} target="_blank" rel="noreferrer">
                <Icon name="download" size={16} /> Resume
              </a>
            )}
          </motion.div>

          <motion.div
            className="hero-meta"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.8, delay: 1.3 }}
          >
            <div className="hero-socials">
              {primary.map((l) => (
                <a
                  key={l.label}
                  className="icon-btn"
                  href={l.href}
                  target={l.href.startsWith('mailto') ? undefined : '_blank'}
                  rel="noreferrer"
                  aria-label={l.label}
                  title={l.label}
                >
                  <Icon name={l.icon} />
                </a>
              ))}
            </div>
            <span className="hero-divider" />
            <span className="chip">
              <Icon name="pin" size={14} /> {profile.location}
            </span>
            {profile.status && (
              <span className="chip">
                <span className="status-dot" /> {profile.status}
              </span>
            )}
          </motion.div>
        </div>

        {box.mode !== 'none' && (
          <motion.div
            ref={viewportRef}
            className="hero-viewport"
            initial={{ opacity: 0, scale: 0.94 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1.2, delay: 0.5, ease }}
          >
            <div className="viewport-glow" aria-hidden />
            <span className="corner tl" />
            <span className="corner tr" />
            <span className="corner bl" />
            <span className="corner br" />
            <div className="viewport-label mono">
              <span>{box.labels.topLeft}</span>
              <span className="muted">{box.labels.topRight}</span>
            </div>
            {box.mode === 'gears' && (
              <Suspense fallback={null}>
                <HeroGears />
              </Suspense>
            )}
            {box.mode === 'model' && box.model && <ModelViewer src={box.model} className="hero-model" />}
            {box.mode === 'comingSoon' && <ComingSoonPanel />}
            <div className="viewport-foot mono muted">
              {box.labels.showCoords ? <Coords target={viewportRef} /> : <span />}
              <span>{box.labels.bottomRight}</span>
            </div>
          </motion.div>
        )}
      </div>

      <motion.button
        className="scroll-hint mono"
        onClick={() => scrollToId(sections.find((s) => s.enabled)?.id ?? 'top')}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.8 }}
        aria-label="Scroll down"
      >
        <span>scroll</span>
        <span className="scroll-line" />
      </motion.button>
    </section>
  );
}
