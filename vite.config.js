import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// Quattro pagine vere, una per indirizzo: /, /classificatore, /gestionale e la 404
export default defineConfig(({ isSsrBuild }) => ({
  plugins: [react()],
  appType: 'mpa',
  build: isSsrBuild ? { copyPublicDir: false } : { rollupOptions: { input: ['index.html', 'classificatore.html', 'gestionale.html', '404.html'] } },
}))
