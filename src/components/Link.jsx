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

// La riga in fondo a ogni pagina
export function Legal() {
  return (
    <div className="legal">
      <span>Massimo Di Caro</span>
      {PARTITA_IVA && <span>Partita IVA {PARTITA_IVA}</span>}
      <a href="/privacy">Privacy</a>
    </div>
  )
}
