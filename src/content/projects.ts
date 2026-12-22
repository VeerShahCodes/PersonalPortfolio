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
  },
  {
    slug: 'frc-2026-climber',
    title: 'FRC 2026 Robot Climber',
    summary:
      "The climber arms on FRC Team 589's 2026 competition robot, designed in Autodesk Inventor during my first season on the CAD team. They consistently scored us points in matches.",
    category: 'cad',
    date: '2026-02',
    tools: ['Autodesk Inventor', 'Mechanism design', 'FRC'],
    cover: 'projects/frc-2026-climber/match.jpg',
    model: 'projects/frc-2026-climber/climber.glb',
    description: [
      "For REBUILT, the 2026 FIRST Robotics Competition game, I joined Team 589's CAD team in my first season and helped design our competition robot. I was in charge of the climber arms, the mechanism that lets the robot climb the tower for points, and designed them myself. Once they were finished, I moved on to help with other parts of the robot.",
      'We designed everything in Autodesk Inventor using local files instead of a cloud-based CAD platform, which made it hard for several people to work on one robot at once. I learned a lot about CAD, and just as much about coordinating with the rest of the team to keep our parts and assemblies in sync despite that.',
      'The climbers held up in competition and consistently won us points in matches.',
    ],
    gallery: [
      { src: 'projects/frc-2026-climber/match.jpg', caption: 'Our robot at the tower during a match' },
      { src: 'projects/frc-2026-climber/robot-cad.jpg', caption: 'Full robot assembly in Inventor' },
      { src: 'projects/frc-2026-climber/climber-closeup.jpg', caption: 'Close-up of the climber arms' },
    ],
  },
  {
    slug: 'cadsync',
    title: 'CADSync',
    summary:
      "A Windows app that keeps Team 589's Inventor files in sync with Google Drive. It knows who changed what, flags conflicts instead of overwriting work, shows when a teammate is syncing, and uploads a full robot about 5 times faster than the tool we used before.",
    category: 'code',
    date: '2026-12',
    tools: ['C#', '.NET', 'Windows Forms', 'Google Drive API', 'xUnit'],
    cover: 'projects/cadsync/main.png',
    description: [
      'Our team designs in Autodesk Inventor with local files, and we shared them through a Google Drive folder using FreeFileSync. That tool can only compare two folders. It cannot tell whether you or a teammate changed a file, so it was easy to overwrite someone else’s work without noticing. After living with that during the 2026 season, I built a replacement made for how a CAD team actually works.',
      'CADSync remembers both folders from the last sync, so it knows which side changed each file. Your edits go up to Drive and teammates’ edits come down. If the same file changed on both sides, it never picks a winner on its own: it marks the file and asks you to choose. Every sync is logged with who sent it and a short note, and nothing is ever really lost. Replaced files stay in Drive’s version history and in a local backup folder, so the History tab can bring back an older copy.',
      'It signs in to Google Drive directly, so teammates don’t need Drive for Desktop. A Team tab adds leaders, admins, and members, with rules for who can delete files or restore old versions. It ships as a single .exe with nothing to install, along with a download page and a built-in help manual.',
      'The hardest part was making it safe for a whole team at once. Only one person can sync at a time, and everyone else sees who is syncing and how far along they are. Google Drive has no locks, and its file lists can lag by a moment, so in early tests two PCs that pressed Sync together sometimes both got through. I fixed that by ordering syncs with Google’s own timestamps and checking again before starting. In the latest test, two PCs started together 20 times and exactly one went ahead every time.',
      'It also handles bad Wi-Fi. If the connection drops in the middle of a sync, CADSync pauses, waits, and makes sure nobody else has started before it carries on. I tested this by cutting the connection during real uploads: every file arrived intact, with no duplicates.',
      'I wrote it in C# on .NET with Windows Forms. The sync engine is kept separate from the interface and covered by 97 xUnit tests, which use real folders, a fake in-memory Google Drive, and a small local server that speaks Drive’s API so connections can really break. I also ran it end to end on a real shared drive. In my benchmarks against FreeFileSync, CADSync uploaded our whole robot folder about 5 times faster.',
    ],
    gallery: [
      { src: 'projects/cadsync/main.png', caption: 'Compare shows what changed on each side and what will happen to it' },
      { src: 'projects/cadsync/teammate.png', caption: 'Everyone can see when a teammate is syncing, so two people never sync at once' },
      { src: 'projects/cadsync/syncing.png', caption: 'Live progress while a sync runs' },
      { src: 'projects/cadsync/offline.png', caption: 'If the internet drops, the sync pauses and carries on by itself' },
      { src: 'projects/cadsync/team.png', caption: 'The Team tab, with roles and Drive access for each person' },
    ],
    links: [
      { label: 'GitHub', href: 'https://github.com/VeerShahCodes/CADSync' },
      { label: 'Download page', href: 'https://cadsync-website.vercel.app' },
    ],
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
