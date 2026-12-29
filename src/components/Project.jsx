import { Art } from './Art'
import { useLang } from '../lang'
import { Contacts, LangSwitch, Legal, NavLink } from './Link'

// I pezzi delle pagine progetto
export function Opening({ tone, next, title, flat, label }) {
  const { paths, menu, back, next: nextWord, drag } = useLang()
  return (
    <div className={`opening ${tone}`}>
      <nav className="top" aria-label={menu}>
        <NavLink href={paths.home}>{back}</NavLink>
        <NavLink href={paths[next]}>{nextWord}</NavLink>
        <LangSwitch />
      </nav>
      <div className="show">
        <Art svg={title} />
        <div className="flat"><Art svg={flat} /></div>
        <canvas tabIndex={0} role="img" aria-label={label} />
      </div>
      <p className="hint">{drag}</p>
    </div>
  )
}

export function Intro({ title, children }) {
  return (
    <header className="line">
      <div className="box head2">
        <h1 className="h-big">{title}</h1>
        <div>{children}</div>
      </div>
    </header>
  )
}

export function Cut({ svg, width }) {
  return <h2 className="cutw" style={width && { maxWidth: width }}><Art svg={svg} /></h2>
}

// Il 3D resta fermo accanto mentre i passaggi scorrono: una vista per ogni <Step>
export function Story({ flat, label, children }) {
  return (
    <div className="story">
      <div className="scene">
        <div className="flat"><Art svg={flat} /></div>
        <canvas tabIndex={0} role="img" aria-label={label} />
      </div>
      <div>{children}</div>
    </div>
  )
}

export function Step({ title, text, icons, children }) {
  return (
    <article className="step">
      {icons && <div className="icons">{icons.map((svg, i) => <Art key={i} svg={svg} />)}</div>}
      <h3 className="h-step">{title}</h3>
      <p className="par">{text}</p>
      {children}
    </article>
  )
}

export function Duo({ items }) {
  return <div className="duo">{items.map(([svg, text]) => <div key={text}><Art svg={svg} /><p>{text}</p></div>)}</div>
}

export function Shot({ src, alt, height = 478, children }) {
  return (
    <figure className="shot">
      <img src={src} width="478" height={height} loading="lazy" alt={alt} />
      <figcaption>{children}</figcaption>
    </figure>
  )
}

export function Next({ tone, to, children }) {
  const { paths, next } = useLang()
  return (
    <>
      <footer className={`line ${tone}`}>
        <div className="box next">
          <div><p>{next}</p><NavLink className="to" href={paths[to]}>{children}</NavLink></div>
          <Contacts />
        </div>
      </footer>
      <Legal />
    </>
  )
}
