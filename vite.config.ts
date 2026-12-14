import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
import { viteSingleFile } from 'vite-plugin-singlefile'

// `vite --mode a` / `vite --mode b` pick the survey presentation.
// Each build is one self-contained index.html in dist/<mode>/.
export default defineConfig(({ mode }) => {
  const variant = mode === 'b' ? 'b' : 'a'
  return {
    base: './',
    plugins: [react(), tailwindcss(), viteSingleFile()],
    define: { __VARIANT__: JSON.stringify(mode === 'a' || mode === 'b' ? variant : '') },
    build: { outDir: `dist/${variant}`, emptyOutDir: true },
  }
})
