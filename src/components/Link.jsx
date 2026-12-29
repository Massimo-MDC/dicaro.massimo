import { EMAIL, GITHUB, LINKEDIN } from '../links'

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
