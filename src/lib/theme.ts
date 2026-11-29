import { useCallback, useEffect, useState } from 'react';
import { theme, type Palette } from '../content/theme';

export type Mode = 'dark' | 'light';
const STORAGE_KEY = 'theme-mode';

const kebab = (s: string) => s.replace(/[A-Z]/g, (m) => '-' + m.toLowerCase());

function paletteToVars(p: Palette) {
  return Object.entries(p)
    .map(([k, v]) => `--${kebab(k)}: ${v};`)
    .join('\n  ');
}

function fontsUrl() {
  const fam = (name: string, weights: string) => `family=${name.trim().replace(/\s+/g, '+')}:wght@${weights}`;
  const { display, body, mono } = theme.fonts;
  const parts = [fam(display, '400;500;600;700'), fam(body, '400;500;600'), fam(mono, '400;500')];
  return `https://fonts.googleapis.com/css2?${[...new Set(parts)].join('&')}&display=swap`;
}

/** Inject the palette + fonts from content/theme.ts as CSS variables. */
export function installTheme() {
  const style = document.createElement('style');
  style.id = 'theme-vars';
  style.textContent = `
:root {
  --font-display: '${theme.fonts.display}', ui-sans-serif, system-ui, sans-serif;
  --font-body: '${theme.fonts.body}', ui-sans-serif, system-ui, sans-serif;
  --font-mono: '${theme.fonts.mono}', ui-monospace, SFMono-Regular, Menlo, monospace;
  --radius: ${theme.radius}px;
  --grid-opacity: ${theme.showGrid ? 1 : 0};
}
:root[data-theme='dark'] {
  color-scheme: dark;
  ${paletteToVars(theme.dark)}
}
:root[data-theme='light'] {
  color-scheme: light;
  ${paletteToVars(theme.light)}
}`;
  document.head.appendChild(style);

  const link = document.createElement('link');
  link.rel = 'stylesheet';
  link.href = fontsUrl();
  document.head.appendChild(link);

  document.documentElement.dataset.theme = initialMode();
  // Drop the pre-paint background from index.html so the page background
  // comes from <body> (otherwise it covers the background grid).
  document.documentElement.style.background = '';
}

function initialMode(): Mode {
  let saved: string | null = null;
  try {
    saved = localStorage.getItem(STORAGE_KEY);
  } catch {
    /* storage blocked — fall through */
  }
  if (saved === 'dark' || saved === 'light') return saved;
  if (theme.defaultMode === 'system') {
    return window.matchMedia('(prefers-color-scheme: light)').matches ? 'light' : 'dark';
  }
  return theme.defaultMode;
}

export function useThemeMode() {
  const [mode, setMode] = useState<Mode>(() => (document.documentElement.dataset.theme as Mode) || 'dark');

  useEffect(() => {
    document.documentElement.dataset.theme = mode;
  }, [mode]);

  const toggle = useCallback(() => {
    setMode((m) => {
      const next = m === 'dark' ? 'light' : 'dark';
      try {
        localStorage.setItem(STORAGE_KEY, next);
      } catch {
        /* ignore */
      }
      return next;
    });
  }, []);

  return { mode, toggle };
}

/** Read a CSS variable's current value (used by the 3D hero). */
export function cssVar(name: string) {
  return getComputedStyle(document.documentElement).getPropertyValue(name).trim();
}
