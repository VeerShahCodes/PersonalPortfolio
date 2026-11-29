import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import App from './App';
import { profile } from './content/profile';
import { installTheme } from './lib/theme';
import { startSmoothScroll } from './lib/scroll';
import './styles.css';

installTheme();
startSmoothScroll();
document.title = `${profile.fullName} — Engineering Portfolio`;

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <App />
  </StrictMode>,
);
