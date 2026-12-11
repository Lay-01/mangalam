import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// Netlify serves the site from the domain root, while GitHub Pages serves it
// from the /mangalam/ sub-path. Netlify sets NETLIFY=true during its builds.
export default defineConfig({
  plugins: [react()],
  base: process.env.NETLIFY === 'true' ? '/' : '/mangalam/',
});
