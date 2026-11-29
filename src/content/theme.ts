/* ============================================================================
 *  THEME — change the whole look of the site from this one file.
 *
 *  Palette name: "Machined"
 *  Graphite + warm paper neutrals, a signal-orange accent (the colour of a
 *  CNC "cycle start" button), and a blueprint-blue secondary.
 *
 *  Every value here becomes a CSS variable (e.g. `accent` → `--accent`), so
 *  any change shows up everywhere instantly in dev mode.
 * ========================================================================== */

export interface Palette {
  /** Page background */
  bg: string;
  /** Slightly raised surfaces: cards, nav, modals */
  surface: string;
  /** Even more raised: hovered cards, chips */
  surface2: string;
  /** Hairline borders */
  border: string;
  /** Main text */
  text: string;
  /** Secondary text */
  muted: string;
  /** Primary brand colour — buttons, highlights, links */
  accent: string;
  /** Text colour that sits on top of `accent` */
  accentInk: string;
  /** Secondary colour — tags, gradients, the 3D hero */
  accent2: string;
  /** Background grid line colour */
  grid: string;
}

export const theme = {
  /** 'dark' | 'light' | 'system' — what first-time visitors see */
  defaultMode: 'dark' as 'dark' | 'light' | 'system',

  /** Show the sun/moon toggle in the nav */
  showThemeToggle: true,

  dark: {
    bg: '#0c0d10',
    surface: '#14161b',
    surface2: '#1b1e25',
    border: 'rgba(255, 255, 255, 0.08)',
    text: '#eceef2',
    muted: '#8b929e',
    accent: '#ff6a2b',
    accentInk: '#140a05',
    accent2: '#5b9bff',
    grid: 'rgba(255, 255, 255, 0.035)',
  } satisfies Palette,

  light: {
    bg: '#f4f2ed',
    surface: '#fbfaf7',
    surface2: '#ffffff',
    border: 'rgba(20, 22, 27, 0.10)',
    text: '#15171c',
    muted: '#626874',
    accent: '#e8521a',
    accentInk: '#ffffff',
    accent2: '#2f6fe4',
    grid: 'rgba(20, 22, 27, 0.05)',
  } satisfies Palette,

  /**
   * Fonts are loaded from Google Fonts automatically — just change the names.
   * Browse: https://fonts.google.com
   */
  fonts: {
    display: 'Space Grotesk', // headings
    body: 'Inter', // paragraphs
    mono: 'JetBrains Mono', // labels, tags, code-ish details
  },

  /** Corner roundness of cards and buttons, in px */
  radius: 18,

  /** Show the faint engineering-paper grid behind the page */
  showGrid: true,

  /** 3D object in the hero. Set to false to hide it. */
  hero3D: true,

  /**
   * Small text in the corners of the 3D box. Set any to '' to leave it empty.
   * Example: topLeft: 'swerve_module_v3.f3d' once you have your own model.
   */
  heroLabels: {
    topLeft: '',
    topRight: 'drag to orbit',
    bottomRight: '20T : 12T',
    /** Live X/Y cursor readout in the bottom-left corner */
    showCoords: true,
  },
};
