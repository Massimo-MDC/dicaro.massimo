import { LANGS, useLang } from '../lang'
import { EMAIL, GITHUB, LINKEDIN, PARTITA_IVA } from '../links'

// Link di testo con la sottolineatura che si ridisegna
export function NavLink({ href, children, className = '' }) {
  return <a className={`nav ${className}`.trim()} href={href}><span className="u">{children}</span></a>
}

export function Button({ href, children }) {
  return <a className="btn" href={href}>{children}</a>
}

export function Contacts({ mail = true }) {
  return (
    <div className="links">
      {mail && EMAIL && <NavLink href={`mailto:${EMAIL}`}>{EMAIL}</NavLink>}
      <NavLink href={GITHUB}>GitHub</NavLink>
      <NavLink href={LINKEDIN}>LinkedIn</NavLink>
    </div>
  )
}

// IT / EN: porta alla stessa pagina nell'altra lingua
export function LangSwitch() {
  const { lang, page, choose } = useLang()
  return (
    <div className="langs" role="group" aria-label={choose}>
      {Object.values(LANGS).map((l) => (
        <a key={l.lang} href={l.paths[page]} lang={l.lang} hrefLang={l.lang} aria-label={l.name} aria-current={l.lang === lang ? 'true' : undefined}>{l.lang.toUpperCase()}</a>
      ))}
    </div>
  )
}

// La riga in fondo a ogni pagina
export function Legal() {
  const { paths, vat } = useLang()
  return (
    <div className="legal">
      <span>Massimo Di Caro</span>
      {PARTITA_IVA && <span>{vat} {PARTITA_IVA}</span>}
      <a href={paths.privacy}>Privacy</a>
    </div>
  )
}
