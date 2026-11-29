/* ============================================================================
 *  PROJECTS — the main event.
 *
 *  To add a project:
 *    1. (optional) Make a folder: public/projects/<slug>/ and drop images,
 *       a .glb 3D model, etc. in it.
 *    2. Copy the TEMPLATE at the bottom of this file into the `projects`
 *       array and fill it in. Only `slug`, `title`, `summary`, `category`,
 *       and `date` are required — everything else is optional.
 *
 *  Projects are sorted automatically: featured first, then newest date.
 *  No cover image? A blueprint-style cover is generated for you.
 * ========================================================================== */

/** Filter chips are built from the categories your projects actually use. */
export const categories = {
  cad: { label: 'CAD', color: '#ff6a2b' },
  '3d': { label: '3D / Blender', color: '#b07cff' },
  code: { label: 'Code', color: '#5b9bff' },
  hardware: { label: 'Hardware', color: '#2fc28b' },
  robotics: { label: 'Robotics', color: '#f5b83d' },
} as const;

export type CategoryKey = keyof typeof categories;

export interface Project {
  /** Unique, URL-safe id, e.g. 'swerve-module'. Used in the share link. */
  slug: string;
  title: string;
  /** One or two sentences shown on the card */
  summary: string;
  category: CategoryKey;
  /** 'YYYY-MM' or 'YYYY' — used for sorting and display */
  date: string;
  /** Software, languages, materials… shown as tags */
  tools?: string[];
  /** Path inside /public, e.g. 'projects/swerve-module/cover.jpg' */
  cover?: string;
  /** Longer write-up in the project popup. Each string = one paragraph. */
  description?: string[];
  /** Extra images in the popup */
  gallery?: { src: string; caption?: string }[];
  /** Interactive 3D model (.glb) in the popup, e.g. 'projects/x/model.glb' */
  model?: string;
  /** A YouTube URL to embed in the popup */
  video?: string;
  /** Buttons in the popup: GitHub, demo, Printables, Onshape… */
  links?: { label: string; href: string }[];
  /** Pin to the top and make the card larger */
  featured?: boolean;
  /** Shows a small "In progress" badge */
  inProgress?: boolean;
  /** Hide from the site without deleting it */
  draft?: boolean;
}

/** Show a dashed "Next build" card at the end of the grid */
export const showNextUpCard = true;
export const nextUpText = {
  title: 'Next build loading…',
  text: 'Something new is on the workbench. Check back soon.',
};

export const projects: Project[] = [
  // Your projects go here ↓

  // ── Examples ── these are hidden (`draft: true`). Edit one and delete the
  // `draft` line to publish it, or delete them once you have your own.
  {
    slug: 'example-gearbox',
    title: 'Two-Stage Gearbox',
    summary: 'A compact 3D-printed reduction gearbox designed in Fusion 360 for a small drivetrain.',
    category: 'cad',
    date: '2026-10',
    tools: ['Fusion 360', '3D printing', 'PLA'],
    description: [
      'Replace this with what the project is and why you built it.',
      'Then talk about the process: design decisions, what broke, and what you would change next time.',
    ],
    featured: true,
    draft: true,
  },
  {
    slug: 'example-scouting-app',
    title: 'Scouting App',
    summary: 'A web app for collecting and comparing match data at FRC competitions.',
    category: 'code',
    date: '2026-03',
    tools: ['TypeScript', 'SQL'],
    links: [{ label: 'GitHub', href: 'https://github.com/VeerShahCodes' }],
    draft: true,
  },
  {
    slug: 'example-render',
    title: 'Product Render Study',
    summary: 'Practicing lighting and materials in Blender with a simple product shot.',
    category: '3d',
    date: '2026-08',
    tools: ['Blender'],
    inProgress: true,
    draft: true,
  },
];

/* ----------------------------------------------------------------------------
 *  TEMPLATE — copy everything between the braces into the array above.
 * ----------------------------------------------------------------------------

  {
    slug: 'my-project',
    title: 'My Project',
    summary: 'A one or two sentence pitch for the card.',
    category: 'cad',                 // cad | 3d | code | hardware | robotics
    date: '2026-11',
    tools: ['Fusion 360', '3D printing'],
    cover: 'projects/my-project/cover.jpg',
    description: [
      'First paragraph: what it is and why you built it.',
      'Second paragraph: how you built it, what was hard, what you learned.',
    ],
    gallery: [
      { src: 'projects/my-project/1.jpg', caption: 'Early prototype' },
    ],
    model: 'projects/my-project/model.glb',
    video: 'https://www.youtube.com/watch?v=XXXXXXXXXXX',
    links: [
      { label: 'GitHub', href: 'https://github.com/VeerShahCodes/my-project' },
    ],
    featured: false,
    inProgress: false,
  },

 * ------------------------------------------------------------------------- */
