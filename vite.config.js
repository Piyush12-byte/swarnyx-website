import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// `npm run build` → production build for normal hosting (clean URLs, BrowserRouter).
// Set VITE_BASE=/repo-name/ to build for a sub-folder, e.g. GitHub Pages
// (the GitHub workflow in .github/workflows does this automatically).
// `npm run build:preview` → self-contained build with relative paths + hash routing,
// handy for static previews or hosts without SPA rewrites.
export default defineConfig(({ mode }) => ({
  plugins: [react()],
  base: mode === 'preview' ? './' : process.env.VITE_BASE || '/',
  build: { outDir: mode === 'preview' ? 'dist-preview' : 'dist' },
}))
