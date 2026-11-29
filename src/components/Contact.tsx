import { AnimatePresence, motion } from 'motion/react';
import { useState } from 'react';
import { links } from '../content/links';
import { profile } from '../content/profile';
import { Icon } from './Icon';
import { trackPointer } from './Projects';
import { Reveal } from './Reveal';

export function Contact() {
  const email = links.find((l) => l.href.startsWith('mailto:'));
  const address = email?.href.replace('mailto:', '');
  const [copied, setCopied] = useState(false);

  const copy = async () => {
    if (!address) return;
    try {
      await navigator.clipboard.writeText(address);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      window.location.href = email!.href;
    }
  };

  return (
    <div className="contact-grid">
      <Reveal className="contact-cta card spotlight" onPointerMove={trackPointer}>
        <h3 className="contact-heading">{profile.contact.heading}</h3>
        <p className="muted">{profile.contact.text}</p>
        {email && (
          <div className="contact-actions">
            <a className="btn btn-primary" href={email.href}>
              <Icon name="email" size={16} /> Send an email
            </a>
            <button className="btn btn-ghost" onClick={copy} aria-live="polite">
              <AnimatePresence mode="wait" initial={false}>
                <motion.span
                  key={copied ? 'y' : 'n'}
                  initial={{ opacity: 0, y: 6 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -6 }}
                  transition={{ duration: 0.15 }}
                  className="btn-inner"
                >
                  <Icon name={copied ? 'check' : 'copy'} size={16} /> {copied ? 'Copied!' : 'Copy address'}
                </motion.span>
              </AnimatePresence>
            </button>
          </div>
        )}
      </Reveal>

      <div className="contact-list">
        {links.map((l, i) => (
          <Reveal key={l.href} delay={i * 0.06}>
            <a
              className="contact-row card"
              href={l.href}
              target={l.href.startsWith('mailto') ? undefined : '_blank'}
              rel="noreferrer"
            >
              <span className="contact-icon">
                <Icon name={l.icon} size={20} />
              </span>
              <span className="contact-text">
                <span className="mono muted contact-label">{l.label}</span>
                <span className="contact-handle">{l.handle ?? l.label}</span>
              </span>
              <span className="contact-arrow">
                <Icon name="arrow" size={18} />
              </span>
            </a>
          </Reveal>
        ))}
      </div>
    </div>
  );
}
