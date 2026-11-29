import { motion } from 'motion/react';
import { useEffect, useRef, useState } from 'react';
import { categories, type Project } from '../content/projects';
import { lockScroll } from '../lib/scroll';
import { asset, formatDate, youtubeEmbed } from '../lib/util';
import { BlueprintCover } from './BlueprintCover';
import { Icon } from './Icon';

declare module 'react' {
  // eslint-disable-next-line @typescript-eslint/no-namespace
  namespace JSX {
    interface IntrinsicElements {
      'model-viewer': React.DetailedHTMLProps<React.HTMLAttributes<HTMLElement>, HTMLElement> & Record<string, unknown>;
    }
  }
}

export function ModelViewer({ src, poster, className = 'modal-media model' }: { src: string; poster?: string; className?: string }) {
  const [ready, setReady] = useState(false);
  useEffect(() => {
    // Only download the 3D viewer when a model is actually shown.
    import('@google/model-viewer').then(() => setReady(true));
  }, []);
  if (!ready) return <div className={`${className} skeleton`} />;
  return (
    <model-viewer
      class={className}
      src={asset(src)}
      poster={poster ? asset(poster) : undefined}
      camera-controls=""
      auto-rotate=""
      shadow-intensity="1"
      exposure="1"
      touch-action="pan-y"
      interaction-prompt="auto"
    />
  );
}

export function ProjectModal({ project, onClose }: { project: Project; onClose: () => void }) {
  const cat = categories[project.category];
  const panelRef = useRef<HTMLDivElement>(null);
  const embed = project.video ? youtubeEmbed(project.video) : null;

  useEffect(() => {
    lockScroll(true);
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && onClose();
    window.addEventListener('keydown', onKey);
    panelRef.current?.focus();
    return () => {
      lockScroll(false);
      window.removeEventListener('keydown', onKey);
    };
  }, [onClose]);

  return (
    <motion.div
      className="modal-backdrop"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.25 }}
      onClick={onClose}
    >
      <motion.div
        ref={panelRef}
        className="modal"
        role="dialog"
        aria-modal="true"
        aria-labelledby="modal-title"
        tabIndex={-1}
        data-lenis-prevent
        style={{ ['--cat' as string]: cat.color }}
        initial={{ opacity: 0, y: 40, scale: 0.97 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        exit={{ opacity: 0, y: 30, scale: 0.98 }}
        transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
        onClick={(e) => e.stopPropagation()}
      >
        <button className="icon-btn modal-close" onClick={onClose} aria-label="Close">
          <Icon name="close" />
        </button>

        {project.model ? (
          <ModelViewer src={project.model} poster={project.cover} />
        ) : embed ? (
          <div className="modal-media video">
            <iframe src={embed} title={project.title} allow="accelerometer; encrypted-media; gyroscope; picture-in-picture" allowFullScreen />
          </div>
        ) : project.cover ? (
          <img className="modal-media" src={asset(project.cover)} alt={project.title} />
        ) : (
          <div className="modal-media">
            <BlueprintCover seed={project.slug} color={cat.color} label={project.title} />
          </div>
        )}

        <div className="modal-body">
          <div className="modal-meta mono">
            <span className="cat-chip">{cat.label}</span>
            <span>{formatDate(project.date)}</span>
            {project.inProgress && <span className="cat-chip wip">In progress</span>}
          </div>
          <h3 id="modal-title" className="modal-title">
            {project.title}
          </h3>
          <p className="lead">{project.summary}</p>

          {project.tools && project.tools.length > 0 && (
            <ul className="tags">
              {project.tools.map((t) => (
                <li key={t} className="tag mono">
                  {t}
                </li>
              ))}
            </ul>
          )}

          {project.description?.map((para, i) => (
            <p key={i} className="modal-para">
              {para}
            </p>
          ))}

          {project.model && embed && (
            <div className="modal-media video inline">
              <iframe src={embed} title={project.title} allow="accelerometer; encrypted-media; gyroscope; picture-in-picture" allowFullScreen />
            </div>
          )}

          {project.gallery && project.gallery.length > 0 && (
            <div className="gallery">
              {project.gallery.map((g) => (
                <figure key={g.src}>
                  <img src={asset(g.src)} alt={g.caption ?? ''} loading="lazy" />
                  {g.caption && <figcaption className="mono">{g.caption}</figcaption>}
                </figure>
              ))}
            </div>
          )}

          {project.links && project.links.length > 0 && (
            <div className="modal-links">
              {project.links.map((l) => (
                <a key={l.href} className="btn btn-ghost" href={l.href} target="_blank" rel="noreferrer">
                  {l.label} <Icon name="arrow" size={15} />
                </a>
              ))}
            </div>
          )}
        </div>
      </motion.div>
    </motion.div>
  );
}
