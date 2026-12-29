import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

const PAGES = [
  'index.html', 'classificatore.html', 'gestionale.html', 'privacy.html',
  'en.html', 'en/classifier.html', 'en/farm-app.html', 'en/privacy.html',
  '404.html',
]

// Una pagina vera per ogni indirizzo: quelle in italiano, quelle in inglese sotto /en e la 404
export default defineConfig(({ isSsrBuild }) => ({
  plugins: [react()],
  appType: 'mpa',
  build: isSsrBuild ? { copyPublicDir: false } : { rollupOptions: { input: PAGES } },
}))
