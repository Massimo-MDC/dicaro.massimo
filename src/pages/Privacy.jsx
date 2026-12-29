import '../styles/privacy.css'
import titolo from '../art/privacy.svg?raw'
import { Art } from '../components/Art'
import { LangSwitch, Legal, NavLink } from '../components/Link'
import { Page } from '../components/Page'
import { LANGS } from '../lang'
import { EMAIL, LINKEDIN } from '../links'

const Me = () => (EMAIL ? <a href={`mailto:${EMAIL}`}>{EMAIL}</a> : <a href={LINKEDIN}>LinkedIn</a>)

// Trasforma {me} e [testo](indirizzo) in link veri
const rich = (text) =>
  text.split(/(\{me\}|\[[^\]]+\]\([^)]+\))/).map((part, i) => {
    if (part === '{me}') return <Me key={i} />
    const link = part.match(/^\[(.+)\]\((.+)\)$/)
    return link ? <a key={i} href={link[2]}>{link[1]}</a> : part
  })

export function Privacy({ t }) {
  const { paths, menu, back } = LANGS[t.lang]
  return (
    <Page lang={t.lang} page="privacy">
      <main className="privacy">
        <nav className="top" aria-label={menu}><NavLink href={paths.home}>{back}</NavLink><LangSwitch /></nav>
        <h1><Art svg={titolo} /></h1>
        <p className="short">{t.short}</p>
        {t.sections.map(([title, texts]) => (
          <section key={title}>
            <h2>{title}</h2>
            <div>{texts.map((text) => <p key={text}>{rich(text)}</p>)}</div>
          </section>
        ))}
      </main>
      <Legal />
    </Page>
  )
}
