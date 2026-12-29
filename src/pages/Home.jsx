import { useEffect } from 'react'
import '../styles/home.css'
import heroLargo from '../art/hero-largo.svg?raw'
import heroAlto from '../art/hero-alto.svg?raw'
import cosaLargo from '../art/cosa-faccio-largo.svg?raw'
import cosaAlto from '../art/cosa-faccio-alto.svg?raw'
import lavori from '../art/lavori.svg?raw'
import progettiLargo from '../art/progetti-largo.svg?raw'
import progettiAlto from '../art/progetti-alto.svg?raw'
import viteLargo from '../art/vite-largo.svg?raw'
import viteAlto from '../art/vite-alto.svg?raw'
import terraLargo from '../art/terra-largo.svg?raw'
import terraAlto from '../art/terra-alto.svg?raw'
import chiLargo from '../art/chi-sono-largo.svg?raw'
import chiAlto from '../art/chi-sono-alto.svg?raw'
import scrivania from '../art/scrivania.svg?raw'
import ciao from '../art/ciao.svg?raw'
import { Art } from '../components/Art'
import { Button, Contacts, Legal, NavLink } from '../components/Link'
import { Veil } from '../components/Veil'
import { GITHUB } from '../links'
import { homeMotion } from '../motion/home'

const SKILLS = ['Analisi dati', 'Sviluppo software', 'Sviluppo web full stack', 'Machine learning', 'Deep learning', 'Computer vision', 'AWS']

// Quattro mestieri, nello stesso ordine delle postazioni disegnate in lavori.svg
const JOBS = [
  ['AI engineering', 'Machine learning classico, reti neurali per la computer vision, LLM.', 'Python, CNN, Transformer'],
  ['Analisi dati', 'Esploro i dati e costruisco modelli per capire cosa raccontano, poi ne ricavo proposte concrete per il marketing.', 'Python, pandas, scikit-learn, SQL'],
  ['Sviluppo web full stack', "API e database da una parte, interfacce web e mobile dall'altra.", 'FastAPI, PostgreSQL, Redis, Next.js, TypeScript, Flutter'],
  ['Cloud engineering', 'Container, rilasci automatici, infrastruttura come codice, monitoraggio.', 'AWS, Docker, Kubernetes, CI/CD, Linux'],
]

const REPOS = [
  ['TicketFlow', 'Exam_Back-End_ticketflow', 'Back-end per eventi e biglietteria, in Java e Spring Boot.'],
  ['Hairbooker', 'Hairbooker', "Web app per prenotare in un barber shop, in React. Progetto d'esame."],
  ['Task Manager', 'Task_Manager', 'Gestione delle attività a colonne, in Java.'],
]

const WORK = [
  ['Dal 2025', 'Titolare di azienda agricola', 'Gestisco vigneti, uliveti e tutte le attività operative.'],
  ['Novembre – dicembre 2026', 'Software engineer, Empowerely', 'Collaborazione a contratto, da remoto. Ho lavorato al back-end della piattaforma SaaS per monitorare i rischi psicosociali e prevenire lo stress da lavoro, con la protezione dei dati richiesta dal GDPR.'],
]

const STUDIES = [
  ['Dal 2024, in corso', 'BSc in Computer Engineering & Artificial Intelligence', 'EPICODE Institute of Technology, terzo anno, interamente in inglese.'],
  ['2025 – 2026', 'Diploma tecnico in Informatica e Telecomunicazioni', "I.I.S. G.B. Odierna, in parallelo all'università."],
  ['2019 – 2024', 'Liceo scientifico, scienze applicate', 'I.I.S. G.B. Odierna.'],
]

// Lo stesso disegno in due formati: il CSS mostra quello giusto per lo schermo
const Both = ({ wide, tall }) => <><Art svg={wide} /><Art svg={tall} /></>

const Timeline = ({ title, items }) => (
  <div>
    <h3>{title}</h3>
    <ul>{items.map(([when, what, text]) => <li key={what}><p className="muted">{when}</p><h4>{what}</h4><p>{text}</p></li>)}</ul>
  </div>
)

export function Home() {
  useEffect(() => homeMotion(), [])

  return (
    <div className="page">
      <div className="wrap">
        <div>
          <nav className="top" aria-label="Principale">
            <NavLink href="#cosa-faccio">Cosa faccio</NavLink>
            <NavLink href="#progetti">Progetti</NavLink>
            <NavLink href="#chi-sono">Chi sono</NavLink>
            <NavLink href="#contatti">Contatti</NavLink>
          </nav>
          <Both wide={heroLargo} tall={heroAlto} />
        </div>
        <ul className="skills" aria-label="Competenze">{SKILLS.map((s) => <li key={s}>{s}</li>)}</ul>
      </div>

      <header className="intro2">
        <h1 className="h-big">AI engineer e sviluppatore software</h1>
        <div>
          <p className="lead">Sono Massimo Di Caro. Studio Computer Engineering &amp; AI, sviluppo software e mando avanti un'azienda agricola in Sicilia. Molti dei miei progetti nascono lì, tra i filari.</p>
          <Button href="#progetti">Guarda i progetti</Button>
        </div>
      </header>

      <section id="cosa-faccio" className="does">
        <h2><Both wide={cosaLargo} tall={cosaAlto} /></h2>
        <div className="stage"><div className="pan"><Art svg={lavori} /></div></div>
        <div className="jobs">
          {JOBS.map(([name, text, tools], i) => (
            <article key={name} className={i ? 'job' : 'job on'} data-job={i}>
              <h3><button type="button" aria-pressed={!i}>{name}</button></h3>
              <div className="more"><p>{text}</p><p className="strong">{tools}</p></div>
            </article>
          ))}
        </div>
      </section>

      <section id="progetti" className="works">
        <h2><Both wide={progettiLargo} tall={progettiAlto} /></h2>
        <article className="full vite">
          <div data-pic=""><div className="wide1"><Both wide={viteLargo} tall={viteAlto} /></div></div>
          <div className="text"><div>
            <h3>Classificatore di malattie della vite</h3>
            <div>
              <p>Riconosce le malattie dalle foto delle foglie. Ho messo a confronto due strade, il machine learning classico e una rete neurale convoluzionale, su un problema che incontro nei miei vigneti.</p>
              <p className="strong">Computer vision, machine learning, CNN</p>
              <Button href="/classificatore">Scopri il classificatore</Button>
            </div>
          </div></div>
        </article>
        <article className="full terra">
          <div className="text"><div>
            <div>
              <h3>Gestionale per aziende agricole</h3>
              <p className="strong">In sviluppo</p>
            </div>
            <div>
              <p>App mobile per operai, costi, agevolazioni e macchinari. Riconosce anche le malattie delle colture.</p>
              <Button href="/gestionale">Scopri il gestionale</Button>
            </div>
          </div></div>
          <div data-pic=""><div className="wide1"><Both wide={terraLargo} tall={terraAlto} /></div></div>
        </article>
        <div className="line">
          <div className="others">
            <h3>Altri progetti su GitHub</h3>
            <ul className="gh">{REPOS.map(([name, repo, text]) => <li key={repo}><NavLink href={`${GITHUB}/${repo}`}>{name}</NavLink><p>{text}</p></li>)}</ul>
          </div>
        </div>
      </section>

      <section id="chi-sono" className="who">
        <div>
          <h2><Both wide={chiLargo} tall={chiAlto} /></h2>
          <div>
            <div className="about">
              <p className="big">Sviluppo software, studio Computer Engineering &amp; AI e gestisco vigneti e uliveti a Palma di Montechiaro, in provincia di Agrigento.</p>
              <p>Le malattie delle colture e i costi dei trattamenti li vedo sul campo: da lì partono i miei progetti di computer vision e il gestionale.</p>
              <p>Sono disponibile da remoto e al trasferimento.</p>
              <Contacts mail={false} />
            </div>
            <Art svg={scrivania} />
          </div>
        </div>
      </section>

      <section className="cv">
        <Timeline title="Lavoro" items={WORK} />
        <Timeline title="Studi" items={STUDIES} />
      </section>

      <footer id="contatti" className="contact">
        <div>
          <div>
            <h2 className="h-big">Hai un progetto?<br />Scrivimi</h2>
            <Contacts />
          </div>
          <Art svg={ciao} />
        </div>
      </footer>
      <Legal />
      <Veil />
    </div>
  )
}
