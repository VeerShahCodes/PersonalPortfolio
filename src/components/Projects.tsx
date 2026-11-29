import { AnimatePresence, LayoutGroup, motion } from 'motion/react';
import { useMemo, type PointerEvent } from 'react';
import { categories, nextUpText, projects, showNextUpCard, type CategoryKey, type Project } from '../content/projects';
import { asset, formatDate } from '../lib/util';
import { BlueprintCover } from './BlueprintCover';
import { Icon } from './Icon';

// While running locally (`npm run dev`), add ?drafts to the URL to preview drafts.
const showDrafts = import.meta.env.DEV && new URLSearchParams(location.search).has('drafts');

export const visibleProjects = projects
  .filter((p) => showDrafts || !p.draft)
  .sort((a, b) => Number(!!b.featured) - Number(!!a.featured) || b.date.localeCompare(a.date));

export const usedCategories = [...new Set(visibleProjects.map((p) => p.category))] as CategoryKey[];

/** Moves a soft spotlight under the cursor on cards. */
export function trackPointer(e: PointerEvent<HTMLElement>) {
  const r = e.currentTarget.getBoundingClientRect();
  e.currentTarget.style.setProperty('--mx', `${e.clientX - r.left}px`);
  e.currentTarget.style.setProperty('--my', `${e.clientY - r.top}px`);
}

export function Filters({ value, onChange }: { value: string; onChange: (v: string) => void }) {
  if (usedCategories.length < 2) return null;
  const opts = ['all', ...usedCategories];
  return (
    <div className="filters" role="tablist" aria-label="Filter projects">
      {opts.map((o) => (
        <button key={o} role="tab" aria-selected={value === o} className={`filter ${value === o ? 'is-active' : ''}`} onClick={() => onChange(o)}>
          {value === o && <motion.span layoutId="filter-pill" className="filter-pill" transition={{ type: 'spring', stiffness: 400, damping: 34 }} />}
          <span className="filter-text">{o === 'all' ? 'All' : categories[o as CategoryKey].label}</span>
        </button>
      ))}
    </div>
  );
}

function ProjectCard({ p, index, onOpen }: { p: Project; index: number; onOpen: (slug: string) => void }) {
  const cat = categories[p.category];
  return (
    <motion.article
      layout
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '0px 0px -8% 0px' }}
      exit={{ opacity: 0, scale: 0.96 }}
      transition={{ duration: 0.6, delay: (index % 3) * 0.08, ease: [0.22, 1, 0.36, 1] }}
      className={`project card spotlight ${p.featured ? 'is-featured' : ''}`}
      style={{ ['--cat' as string]: cat.color }}
      onPointerMove={trackPointer}
    >
      <button className="project-hit" onClick={() => onOpen(p.slug)} aria-label={`Open ${p.title}`} />
      <div className="project-cover">
        {p.cover ? <img src={asset(p.cover)} alt="" loading="lazy" /> : <BlueprintCover seed={p.slug} color={cat.color} label={p.title} />}
        <div className="project-badges">
          <span className="cat-chip mono">{cat.label}</span>
          {p.inProgress && <span className="cat-chip mono wip">In progress</span>}
          {p.model && (
            <span className="cat-chip mono" title="Has an interactive 3D model">
              <Icon name="cube" size={12} /> 3D
            </span>
          )}
        </div>
      </div>
      <div className="project-body">
        <div className="project-meta mono">
          <span>{formatDate(p.date)}</span>
          <span className="project-arrow">
            <Icon name="arrow" size={18} />
          </span>
        </div>
        <h3 className="project-title">{p.title}</h3>
        <p className="project-summary">{p.summary}</p>
        {p.tools && p.tools.length > 0 && (
          <ul className="tags">
            {p.tools.slice(0, 5).map((t) => (
              <li key={t} className="tag mono">
                {t}
              </li>
            ))}
          </ul>
        )}
      </div>
    </motion.article>
  );
}

function NextUpCard({ wide }: { wide: boolean }) {
  return (
    <motion.article
      layout
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
      className={`next-up ${wide ? 'is-wide' : ''}`}
    >
      <div className="next-up-icon">
        <svg viewBox="0 0 48 48" width="48" height="48" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden>
          <g className="spin-slow" style={{ transformOrigin: '24px 24px' }}>
            <circle cx="24" cy="24" r="9" />
            {Array.from({ length: 8 }, (_, i) => {
              const a = (i / 8) * Math.PI * 2;
              return <line key={i} x1={24 + Math.cos(a) * 11} y1={24 + Math.sin(a) * 11} x2={24 + Math.cos(a) * 16} y2={24 + Math.sin(a) * 16} strokeWidth="3" />;
            })}
            <circle cx="24" cy="24" r="3" />
          </g>
        </svg>
      </div>
      <h3>{wide ? nextUpText.title : nextUpText.moreTitle}</h3>
      <p>{wide ? nextUpText.text : nextUpText.moreText}</p>
      <span className="mono muted next-up-tag">{nextUpText.tag}</span>
    </motion.article>
  );
}

export function Projects({ filter, onOpen }: { filter: string; onOpen: (slug: string) => void }) {
  const list = useMemo(() => (filter === 'all' ? visibleProjects : visibleProjects.filter((p) => p.category === filter)), [filter]);

  return (
    <LayoutGroup>
      <motion.div layout className="projects-grid">
        <AnimatePresence mode="popLayout">
          {list.map((p, i) => (
            <ProjectCard key={p.slug} p={p} index={i} onOpen={onOpen} />
          ))}
          {showNextUpCard && filter === 'all' && <NextUpCard key="__next" wide={visibleProjects.length === 0} />}
        </AnimatePresence>
      </motion.div>
    </LayoutGroup>
  );
}
