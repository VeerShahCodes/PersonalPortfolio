import { AnimatePresence, motion, useScroll, useSpring } from 'motion/react';
import { useEffect, useState } from 'react';
import { profile } from '../content/profile';
import { sections } from '../content/sections';
import { theme } from '../content/theme';
import { scrollToId } from '../lib/scroll';
import { useThemeMode } from '../lib/theme';
import { Icon } from './Icon';

const items = sections.filter((s) => s.enabled);

export function Nav() {
  const [active, setActive] = useState<string>('');
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const { mode, toggle } = useThemeMode();
  const { scrollYProgress } = useScroll();
  const progress = useSpring(scrollYProgress, { stiffness: 200, damping: 30, restDelta: 0.001 });

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  // Highlight whichever section is in the middle of the screen.
  useEffect(() => {
    const io = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && setActive(e.target.id)),
      { rootMargin: '-45% 0px -50% 0px' },
    );
    items.forEach((s) => {
      const el = document.getElementById(s.id);
      if (el) io.observe(el);
    });
    const top = document.getElementById('top');
    if (top) io.observe(top);
    return () => io.disconnect();
  }, []);

  const go = (id: string) => {
    setOpen(false);
    scrollToId(id);
  };

  return (
    <>
      <motion.div className="scroll-progress" style={{ scaleX: progress }} />
      <motion.nav
        className={`nav ${scrolled ? 'nav-scrolled' : ''}`}
        initial={{ y: -40, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.8, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
      >
        <button className="nav-logo" onClick={() => go('top')} aria-label="Back to top">
          <span className="logo-mark">{profile.firstName[0]}</span>
          <span className="logo-text">
            {profile.firstName.toLowerCase()}
            <span className="accent">.</span>
          </span>
        </button>

        <ul className="nav-links">
          {items.map((s) => (
            <li key={s.id}>
              <button className={`nav-link ${active === s.id ? 'is-active' : ''}`} onClick={() => go(s.id)}>
                {active === s.id && (
                  <motion.span layoutId="nav-pill" className="nav-pill" transition={{ type: 'spring', stiffness: 400, damping: 34 }} />
                )}
                <span className="nav-link-text">{s.nav}</span>
              </button>
            </li>
          ))}
        </ul>

        <div className="nav-actions">
          {theme.showThemeToggle && (
            <button className="icon-btn" onClick={toggle} aria-label={`Switch to ${mode === 'dark' ? 'light' : 'dark'} mode`}>
              <AnimatePresence mode="wait" initial={false}>
                <motion.span
                  key={mode}
                  initial={{ rotate: -90, opacity: 0 }}
                  animate={{ rotate: 0, opacity: 1 }}
                  exit={{ rotate: 90, opacity: 0 }}
                  transition={{ duration: 0.25 }}
                  style={{ display: 'grid' }}
                >
                  <Icon name={mode === 'dark' ? 'sun' : 'moon'} />
                </motion.span>
              </AnimatePresence>
            </button>
          )}
          <button className="icon-btn nav-burger" onClick={() => setOpen((o) => !o)} aria-label="Menu" aria-expanded={open}>
            <Icon name={open ? 'close' : 'menu'} />
          </button>
        </div>

        <AnimatePresence>
          {open && (
            <motion.ul
              className="nav-sheet"
              initial={{ opacity: 0, y: -8, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -8, scale: 0.98 }}
              transition={{ duration: 0.2 }}
            >
              {items.map((s, i) => (
                <li key={s.id}>
                  <button onClick={() => go(s.id)}>
                    <span className="mono muted">{String(i + 1).padStart(2, '0')}</span> {s.nav}
                  </button>
                </li>
              ))}
            </motion.ul>
          )}
        </AnimatePresence>
      </motion.nav>
    </>
  );
}
