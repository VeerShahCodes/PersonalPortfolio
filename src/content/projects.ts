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
  // Mid-tone earthy colours that read on both the forest and off-white backgrounds
  cad: { label: 'CAD', color: '#b8913f' }, // brass
  '3d': { label: '3D / Blender', color: '#b56a45' }, // copper
  code: { label: 'Code', color: '#5f9a6e' }, // sage
  hardware: { label: 'Hardware', color: '#9a7f5a' }, // tan
  robotics: { label: 'Robotics', color: '#4d8c86' }, // patina teal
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
  /** Shown while you have no projects yet */
  title: 'Projects coming soon',
  text: "I'm documenting my CAD, code, and prototyping work. Check back soon to see what I've been building.",
  /** Shown as the last card once you have projects */
  moreTitle: 'More coming soon',
  moreText: "There's always something new on the workbench.",
  /** Small label at the bottom of the card */
  tag: 'coming soon',
};

export const projects: Project[] = [
  // Your projects go here ↓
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
