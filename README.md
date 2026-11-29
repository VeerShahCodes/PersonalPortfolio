# Veer's Portfolio

A fast, animated personal portfolio built with **React + TypeScript + Vite**, with a live 3D hero (three.js), smooth scrolling (Lenis), and motion animations.

Everything you'd want to change lives in **`src/content/`**. You never have to touch the components to update the site.

## Run it locally

```powershell
npm install
npm run dev
```

Open http://localhost:5173. Edits to any file show up instantly.

## Where to change things

| I want to…                         | Edit                          |
| ---------------------------------- | ----------------------------- |
| Add a project                      | `src/content/projects.ts`     |
| Change colours, fonts, roundness   | `src/content/theme.ts`        |
| Change my bio, tagline, facts      | `src/content/profile.ts`      |
| Add a contact link / social        | `src/content/links.ts`        |
| Add or edit skills                 | `src/content/skills.ts`       |
| Add a team, job, award, etc.       | `src/content/experience.ts`   |
| Reorder, rename, or hide sections  | `src/content/sections.ts`     |

### Adding a project

1. Create `public/projects/<slug>/` and put your images in it (and optionally a `.glb` 3D model).
2. In `src/content/projects.ts`, copy the **TEMPLATE** at the bottom of the file into the `projects` array and fill it in.

Only `slug`, `title`, `summary`, `category`, and `date` are required. With no `cover` image, the site generates a technical-drawing style cover so the grid still looks finished.

- **`featured: true`**: the card is larger and pinned first.
- **`model: 'projects/x/model.glb'`**: the popup shows an interactive 3D viewer. In Fusion 360 or Blender, export as glTF Binary (`.glb`).
- **`video`**: a YouTube link that gets embedded in the popup.
- **`draft: true`**: the project is hidden. Run `npm run dev` and open http://localhost:5173/?drafts to preview drafts.

Each project gets a shareable link: `yoursite/#project/<slug>`.

### Changing the colour scheme

Open `src/content/theme.ts` and change the hex codes for `dark` and `light`. The accent colour drives the buttons, highlights, and 3D gear edges. Fonts load from Google Fonts automatically, so just change the font names.

## Deploying to GitHub Pages

1. Create a GitHub repo and push this folder to its `main` branch.
2. In the repo, go to **Settings → Pages → Build and deployment → Source** and choose **GitHub Actions**.
3. Every push to `main` now builds and deploys automatically (see `.github/workflows/deploy.yml`).

Tip: if you name the repo `VeerShahCodes.github.io`, the site is served at `https://VeerShahCodes.github.io/`.

The build uses relative paths, so it also works on Vercel or Netlify with no changes (build command `npm run build`, output folder `dist`).
