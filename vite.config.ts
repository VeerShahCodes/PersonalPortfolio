import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// `base: './'` makes the build work from any URL path, so it deploys to
// GitHub Pages (username.github.io/repo-name/), Vercel, or Netlify unchanged.
export default defineConfig({
  base: './',
  plugins: [react()],
  // three.js and the 3D model viewer are big but load lazily, off the critical path.
  build: { chunkSizeWarningLimit: 700 },
});
