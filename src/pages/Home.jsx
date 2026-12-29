import { useEffect } from 'react'
import '../styles/home.css'
import heroLargo from '../art/hero-largo.svg?raw'
import heroAlto from '../art/hero-alto.svg?raw'
import lavori from '../art/lavori.svg?raw'
import scrivania from '../art/scrivania.svg?raw'
import ciao from '../art/ciao.svg?raw'
import { Art } from '../components/Art'
import { Button, Contacts, LangSwitch, Legal, NavLink } from '../components/Link'
import { Page } from '../components/Page'
import { Veil } from '../components/Veil'
import { LANGS } from '../lang'
import { GITHUB } from '../links'
import { homeMotion } from '../motion/home'

// Lo stesso disegno in due formati: il CSS mostra quello giusto per lo schermo
const Both = ({ wide, tall, label }) => <><Art svg={wide} label={label} /><Art svg={tall} label={label} /></>

const Timeline = ({ title, items }) => (
  <div>
    <h3>{title}</h3>
    <ul>{items.map(([when, what, text]) => <li key={what}><p className="muted">{when}</p><h4>{what}</h4><p>{text}</p></li>)}</ul>
  </div>
)

export function Home({ t }) {
  useEffect(() => homeMotion(), [])
  const { art, labels = {} } = t, { paths, menu } = LANGS[t.lang]
  const [does, projects, about, contact] = t.menu.map(([id]) => id)

  return (
    <Page lang={t.lang} page="home">
      <div className="wrap">
        <div>
          <nav className="top" aria-label={menu}>
            {t.menu.map(([id, name]) => <NavLink key={id} href={`#${id}`}>{name}</NavLink>)}
            <LangSwitch />
          </nav>
          <Both wide={heroLargo} tall={heroAlto} label={labels.hero} />
        </div>
        <ul className="skills" aria-label={t.skillsLabel}>{t.skills.map((s) => <li key={s}>{s}</li>)}</ul>
      </div>

      <header className="intro2">
        <h1 className="h-big">{t.title}</h1>
        <div>
          <p className="lead">{t.intro}</p>
          <Button href={`#${projects}`}>{t.see}</Button>
        </div>
      </header>

      <section id={does} className="does">
        <h2><Both wide={art.cosaLargo} tall={art.cosaAlto} /></h2>
        <div className="stage"><div className="pan"><Art svg={lavori} label={labels.jobs} /></div></div>
        <div className="jobs">
          {t.jobs.map(([name, text, tools], i) => (
            <article key={name} className={i ? 'job' : 'job on'} data-job={i}>
              <h3><button type="button" aria-pressed={!i}>{name}</button></h3>
              <div className="more"><p>{text}</p><p className="strong">{tools}</p></div>
            </article>
          ))}
        </div>
      </section>

      <section id={projects} className="works">
        <h2><Both wide={art.progettiLargo} tall={art.progettiAlto} /></h2>
        <article className="full vite">
          <div data-pic=""><div className="wide1"><Both wide={art.viteLargo} tall={art.viteAlto} /></div></div>
          <div className="text"><div>
            <h3>{t.vite.title}</h3>
            <div>
              <p>{t.vite.text}</p>
              <p className="strong">{t.vite.tools}</p>
              <Button href={paths.vite}>{t.vite.button}</Button>
            </div>
          </div></div>
        </article>
        <article className="full terra">
          <div className="text"><div>
            <div>
              <h3>{t.terra.title}</h3>
              <p className="strong">{t.terra.state}</p>
            </div>
            <div>
              <p>{t.terra.text}</p>
              <Button href={paths.terra}>{t.terra.button}</Button>
            </div>
          </div></div>
          <div data-pic=""><div className="wide1"><Both wide={art.terraLargo} tall={art.terraAlto} /></div></div>
        </article>
        <div className="line">
          <div className="others">
            <h3>{t.othersTitle}</h3>
            <ul className="gh">{t.others.map(([name, repo, text]) => <li key={repo}><NavLink href={`${GITHUB}/${repo}`}>{name}</NavLink><p>{text}</p></li>)}</ul>
          </div>
        </div>
      </section>

      <section id={about} className="who">
        <div>
          <h2><Both wide={art.chiLargo} tall={art.chiAlto} /></h2>
          <div>
            <div className="about">
              <p className="big">{t.about}</p>
              {t.aboutMore.map((text) => <p key={text}>{text}</p>)}
              <Contacts mail={false} />
            </div>
            <Art svg={scrivania} label={labels.desk} />
          </div>
        </div>
      </section>

      <section className="cv">
        <Timeline title={t.workTitle} items={t.work} />
        <Timeline title={t.studiesTitle} items={t.studies} />
      </section>

      <footer id={contact} className="contact">
        <div>
          <div>
            <h2 className="h-big">{t.contact[0]}<br />{t.contact[1]}</h2>
            <Contacts />
          </div>
          <Art svg={ciao} label={labels.ciao} />
        </div>
      </footer>
      <Legal />
      <Veil />
    </Page>
  )
}
