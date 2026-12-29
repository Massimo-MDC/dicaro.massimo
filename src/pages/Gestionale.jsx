import { useEffect } from 'react'
import '../styles/project.css'
import trattore from '../art/trattore.svg?raw'
import operai from '../art/operai.svg?raw'
import macchinari from '../art/macchinari.svg?raw'
import costi from '../art/costi.svg?raw'
import agevolazioni from '../art/agevolazioni.svg?raw'
import fornitori from '../art/fornitori.svg?raw'
import malattie from '../art/malattie.svg?raw'
import { Cut, Intro, Next, Opening, Step, Story } from '../components/Project'
import { Page } from '../components/Page'
import { Veil } from '../components/Veil'
import { projectMotion } from '../motion/project'
import { tractor } from '../scenes/tractor'

// I disegni dei passaggi, nello stesso ordine di `steps` nei testi
const ICONS = [[operai], [macchinari], [costi, agevolazioni], [fornitori], [malattie]]

export function Gestionale({ t }) {
  useEffect(() => projectMotion(tractor), [])

  return (
    <Page lang={t.lang} page="terra">
      <Opening tone="peach" next="vite" title={t.art.titolo} flat={trattore} label={t.label3d} />
      <Intro title={t.title}>
        <p className="lead">{t.lead}</p>
        <p className="muted">{t.state}</p>
      </Intro>

      <section className="line">
        <div className="box stack">
          <Cut svg={t.art.cosaContiene} />
          <Story flat={trattore} label={t.labelStory}>
            {t.steps.map(([title, text], i) => <Step key={title} icons={ICONS[i]} title={title} text={text} />)}
          </Story>
        </div>
      </section>

      <section className="line orange">
        <div className="box stack even">
          <Cut svg={t.art.schermate} />
          <div className="row phones">
            {t.screens.map((name) => (
              <div key={name}><div className="phone"><div>{t.screenWait}</div></div><p>{name}</p></div>
            ))}
          </div>
        </div>
      </section>

      <section className="line">
        <div className="box stack even">
          <Cut svg={t.art.comeFunziona} />
          <p className="beta">{t.howWait}</p>
        </div>
      </section>

      <Next tone="orange" to="vite">{t.next}</Next>
      <Veil />
    </Page>
  )
}
