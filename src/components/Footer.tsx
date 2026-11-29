import { profile } from '../content/profile';
import { scrollToId } from '../lib/scroll';
import { Icon } from './Icon';

export function Footer() {
  return (
    <footer className="footer">
      <div className="container footer-inner">
        <span className="mono muted">
          © {new Date().getFullYear()} {profile.fullName} · Designed &amp; built from scratch
        </span>
        <button className="btn btn-ghost small" onClick={() => scrollToId('top')}>
          Back to top <Icon name="arrowUp" size={14} />
        </button>
      </div>
    </footer>
  );
}
