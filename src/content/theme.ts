/* ============================================================================
 *  THEME — change the whole look of the site from this one file.
 *
 *  Palette name: "Workshop"
 *  Forest green, warm off-white, and brass/tan, like an old drafting table:
 *  green felt, cream paper, brass instruments.
 *    Dark mode:  deep forest background, brass highlights, sage secondary.
 *    Light mode: warm off-white paper, forest-green highlights, brass secondary.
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
    bg: '#0e1712', // deep forest
    surface: '#15221a',
    surface2: '#1c2c22',
    border: 'rgba(240, 232, 214, 0.09)',
    text: '#f1ebdd', // warm off-white
    muted: '#a1a693', // sage grey
    accent: '#cfa962', // brass
    accentInk: '#1a1408',
    accent2: '#86b892', // sage green
    grid: 'rgba(240, 232, 214, 0.04)',
  } satisfies Palette,

  light: {
    bg: '#f3eee2', // warm off-white
    surface: '#f9f6ee',
    surface2: '#fffdf7',
    border: 'rgba(28, 48, 36, 0.12)',
    text: '#17271e', // near-black forest
    muted: '#5e6a5f',
    accent: '#2e5a41', // forest green
    accentInk: '#f6f1e4',
    accent2: '#a7802f', // brass
    grid: 'rgba(28, 48, 36, 0.06)',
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
