import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// Una pagina vera per ogni indirizzo: /, /classificatore, /gestionale, /privacy e la 404
export default defineConfig(({ isSsrBuild }) => ({
  plugins: [react()],
  appType: 'mpa',
  build: isSsrBuild ? { copyPublicDir: false } : { rollupOptions: { input: ['index.html', 'classificatore.html', 'gestionale.html', 'privacy.html', '404.html'] } },
}))
