import { renderToString } from 'react-dom/server'
import { ErrorBoundary } from '../components/ErrorBoundary'
import { Classificatore } from '../pages/Classificatore'
import { Gestionale } from '../pages/Gestionale'
import { Home } from '../pages/Home'
import { NotFound } from '../pages/NotFound'
import { Privacy } from '../pages/Privacy'
import { t as homeIt } from '../text/it/home'
import { t as classificatoreIt } from '../text/it/classificatore'
import { t as gestionaleIt } from '../text/it/gestionale'
import { t as privacyIt } from '../text/it/privacy'
import { t as homeEn } from '../text/en/home'
import { t as classificatoreEn } from '../text/en/classificatore'
import { t as gestionaleEn } from '../text/en/gestionale'
import { t as privacyEn } from '../text/en/privacy'

const PAGES = {
  'index.html': <Home t={homeIt} />,
  'classificatore.html': <Classificatore t={classificatoreIt} />,
  'gestionale.html': <Gestionale t={gestionaleIt} />,
  'privacy.html': <Privacy t={privacyIt} />,
  'en.html': <Home t={homeEn} />,
  'en/classifier.html': <Classificatore t={classificatoreEn} />,
  'en/farm-app.html': <Gestionale t={gestionaleEn} />,
  'en/privacy.html': <Privacy t={privacyEn} />,
  '404.html': <NotFound />,
}

export const files = Object.keys(PAGES)

export const render = (file) => renderToString(<ErrorBoundary>{PAGES[file]}</ErrorBoundary>)
