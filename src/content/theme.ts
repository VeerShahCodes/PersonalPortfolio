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

  /**
   * The big box on the right side of the hero.
   *   mode: 'comingSoon' — a "coming soon" panel (current)
   *         'model'      — YOUR 3D model, spinnable. Put a .glb in /public
   *                        and set `model` below, e.g. 'models/swerve.glb'
   *         'gears'      — decorative spinning gears drawn in code
   *         'none'       — hide the box entirely
   */
  heroBox: {
    mode: 'comingSoon' as 'comingSoon' | 'model' | 'gears' | 'none',
    model: '',
    comingSoon: {
      title: 'Featured model coming soon',
      text: "A 3D model of one of my own designs will live here. You'll be able to spin it around.",
      tag: 'in design',
    },
    /** Small text in the box's corners. Set any to '' to leave it empty. */
    labels: {
      topLeft: '',
      topRight: '',
      bottomRight: '',
      /** Live X/Y cursor readout in the bottom-left corner */
      showCoords: true,
    },
  },

  /**
   * Decorative line drawings of machine parts in the page margins, plus
   * ruler rails on the screen edges (wide screens). Set false to turn off.
   */
  decorations: true,
};
