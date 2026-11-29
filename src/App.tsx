import { AnimatePresence } from 'motion/react';
import { useCallback, useEffect, useState, type ReactNode } from 'react';
import { About } from './components/About';
import { EdgeRails } from './components/Decorations';
import { theme } from './content/theme';
import { Contact } from './components/Contact';
import { Experience } from './components/Experience';
import { Footer } from './components/Footer';
import { Hero } from './components/Hero';
import { Nav } from './components/Nav';
import { ProjectModal } from './components/ProjectModal';
import { Filters, Projects, visibleProjects } from './components/Projects';
import { Section } from './components/Section';
import { Skills } from './components/Skills';
import { sections, type SectionId } from './content/sections';

const PREFIX = '#project/';

/** Open project is kept in the URL hash, so project links are shareable. */
function useOpenProject() {
  const read = () => (location.hash.startsWith(PREFIX) ? decodeURIComponent(location.hash.slice(PREFIX.length)) : null);
  const [slug, setSlug] = useState<string | null>(read);

  useEffect(() => {
    const onHash = () => setSlug(read());
    window.addEventListener('hashchange', onHash);
    return () => window.removeEventListener('hashchange', onHash);
  }, []);

  const open = useCallback((s: string) => {
    history.pushState(null, '', PREFIX + encodeURIComponent(s));
    setSlug(s);
  }, []);

  const close = useCallback(() => {
    history.replaceState(null, '', location.pathname + location.search);
    setSlug(null);
  }, []);

  return { project: visibleProjects.find((p) => p.slug === slug) ?? null, open, close };
}

export default function App() {
  const [filter, setFilter] = useState('all');
  const { project, open, close } = useOpenProject();

  const render: Record<SectionId, () => ReactNode> = {
    about: () => <About />,
    projects: () => <Projects filter={filter} onOpen={open} />,
    skills: () => <Skills />,
    experience: () => <Experience />,
    contact: () => <Contact />,
  };

  const enabled = sections.filter((s) => s.enabled);

  return (
    <>
      <div className="bg-grid" aria-hidden />
      <div className="bg-noise" aria-hidden />
      {theme.decorations && <EdgeRails />}
      <Nav />
      <main>
        <Hero />
        {enabled.map((s, i) => (
          <Section key={s.id} config={s} index={i} aside={s.id === 'projects' ? <Filters value={filter} onChange={setFilter} /> : undefined}>
            {render[s.id]()}
          </Section>
        ))}
      </main>
      <Footer />
      <AnimatePresence>{project && <ProjectModal key={project.slug} project={project} onClose={close} />}</AnimatePresence>
    </>
  );
}
