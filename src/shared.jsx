import '@fontsource/barlow/latin-400.css'
import '@fontsource/barlow/latin-500.css'
import '@fontsource/barlow/latin-600.css'
import '@fontsource/barlow-condensed/latin-700.css'
import './styles/base.css'
import './styles/motion.css'
import { inject } from '@vercel/analytics'
import { createRoot, hydrateRoot } from 'react-dom/client'
import { ErrorBoundary } from './components/ErrorBoundary'

// In produzione la pagina arriva già scritta (scripts/prerender.mjs) e React la prende in carico; in sviluppo la disegna React
export function start(page) {
  const root = document.getElementById('root'), tree = <ErrorBoundary>{page}</ErrorBoundary>
  if (root.firstElementChild) hydrateRoot(root, tree)
  else createRoot(root).render(tree)
  // Visite contate da Vercel, senza cookie. Se cambi strumento aggiorna anche la pagina privacy
  if (import.meta.env.PROD) inject({}, import.meta.env.VITE_VERCEL_OBSERVABILITY_CLIENT_CONFIG)
}
