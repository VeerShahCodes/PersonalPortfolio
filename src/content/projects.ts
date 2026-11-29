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
  {
    slug: 'betterbyte',
    title: 'BetterByte',
    summary:
      'A mobile app that makes home cooking social and rewarding, with weekly challenges, a friends feed, and recipes for any dietary need. Built by a team of three for the Congressional App Challenge.',
    category: 'code',
    date: '2026-10',
    tools: ['React Native', 'Expo', 'TypeScript', 'Supabase'],
    cover: 'https://img.youtube.com/vi/yuF_vg85-bQ/maxresdefault.jpg',
    description: [
      'BetterByte helps people learn to cook at home, even with dietary restrictions, and makes it fun enough to keep doing. Busy schedules push a lot of people toward fast food. Most cooking apps are built for people who already love to cook, so BetterByte rewards the act of cooking itself instead of picture-perfect results.',
      'Users join weekly themed cooking challenges, build streaks, and climb leaderboards against cooks at their own skill level. They can add friends, share dishes they’ve actually made, and browse recipes filtered by cuisine and dietary needs like gluten-free, kosher, or vegan. AI features recommend recipes and summarize reviews.',
      'Our team of three built it for the Congressional App Challenge over September and October 2026. We used React Native and Expo so one codebase runs on phones and desktop, with a Supabase backend for accounts, posts, and the social features.',
      'The biggest thing I took away was what it means to build a full-stack app for real users instead of a tool for myself. Every decision had to start with the user experience.',
    ],
    video: 'https://www.youtube.com/watch?v=yuF_vg85-bQ',
    links: [
      { label: 'GitHub', href: 'https://github.com/arenn22/BetterByte' },
      { label: 'Watch on YouTube', href: 'https://www.youtube.com/watch?v=yuF_vg85-bQ' },
    ],
    featured: true,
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
