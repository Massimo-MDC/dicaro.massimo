import { renderToString } from 'react-dom/server'
import { ErrorBoundary } from '../components/ErrorBoundary'
import { Classificatore } from '../pages/Classificatore'
import { Gestionale } from '../pages/Gestionale'
import { Home } from '../pages/Home'
import { NotFound } from '../pages/NotFound'
import { Privacy } from '../pages/Privacy'

const PAGES = { 'index.html': Home, 'classificatore.html': Classificatore, 'gestionale.html': Gestionale, 'privacy.html': Privacy, '404.html': NotFound }

export const files = Object.keys(PAGES)

export function render(file) {
  const Page = PAGES[file]
  return renderToString(<ErrorBoundary><Page /></ErrorBoundary>)
}
