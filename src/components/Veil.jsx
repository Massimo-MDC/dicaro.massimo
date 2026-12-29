import { Art } from './Art'
import foglia from '../art/velo-foglia.svg?raw'
import trattore from '../art/velo-trattore.svg?raw'

// Il disegno che riempie lo schermo quando passi da una pagina all'altra (vedi motion/travel.js)
export function Veil() {
  return <div className="veil" aria-hidden="true"><Art svg={foglia} /><Art svg={trattore} /></div>
}
