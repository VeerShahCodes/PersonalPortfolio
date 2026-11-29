import { motion } from 'motion/react';
import type { ReactNode } from 'react';
import type { SectionConfig } from '../content/sections';
import { theme } from '../content/theme';
import { SectionDecor } from './Decorations';
import { Reveal } from './Reveal';

interface Props {
  config: SectionConfig;
  index: number;
  children: ReactNode;
  /** Optional element on the right of the heading (e.g. filters) */
  aside?: ReactNode;
}

/**
 * Section wrapper with a CAD-style header: a numbered label on a
 * dimension line (|←—— 01 · ABOUT ——→|) that draws itself in.
 */
export function Section({ config, index, children, aside }: Props) {
  const num = String(index + 1).padStart(2, '0');
  return (
    <section id={config.id} className="section">
      {theme.decorations && <SectionDecor index={index} />}
      <div className="container">
        <header className="section-head">
          <div className="dim-line" aria-hidden>
            <motion.span
              className="dim-rule"
              initial={{ scaleX: 0 }}
              whileInView={{ scaleX: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 1.1, ease: [0.65, 0, 0.35, 1] }}
            />
            <span className="dim-label mono">
              <span className="accent">{num}</span> · {config.nav}
            </span>
          </div>
          <div className="section-title-row">
            <Reveal>
              <h2 className="section-title">{config.title}</h2>
              <p className="section-sub">{config.subtitle}</p>
            </Reveal>
            {aside && <Reveal delay={0.1}>{aside}</Reveal>}
          </div>
        </header>
        {children}
      </div>
    </section>
  );
}
