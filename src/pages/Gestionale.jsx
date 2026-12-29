import { useEffect } from 'react'
import '../styles/project.css'
import titolo from '../art/titolo-terra.svg?raw'
import trattore from '../art/trattore.svg?raw'
import cosaContiene from '../art/cosa-contiene.svg?raw'
import operai from '../art/operai.svg?raw'
import macchinari from '../art/macchinari.svg?raw'
import costi from '../art/costi.svg?raw'
import agevolazioni from '../art/agevolazioni.svg?raw'
import fornitori from '../art/fornitori.svg?raw'
import malattie from '../art/malattie.svg?raw'
import schermate from '../art/schermate.svg?raw'
import comeFunziona from '../art/come-funziona.svg?raw'
import { Cut, Intro, Next, Opening, Step, Story } from '../components/Project'
import { Veil } from '../components/Veil'
import { projectMotion } from '../motion/project'
import { tractor } from '../scenes/tractor'

export function Gestionale() {
  useEffect(() => projectMotion(tractor), [])

  return (
    <div className="page">
      <Opening tone="peach" next="/classificatore" title={titolo} flat={trattore} label="Trattore 3D guidato da Massimo. Si gira trascinando o con le frecce" />
      <Intro title="Gestionale per aziende agricole">
        <p className="lead">Un'app mobile per tenere in un posto solo il lavoro di un'azienda agricola. Nasce dalla mia, tra vigneti e uliveti.</p>
        <p className="muted">In sviluppo</p>
      </Intro>

      <section className="line">
        <div className="box stack">
          <Cut svg={cosaContiene} />
          <Story flat={trattore} label="Il trattore in 3D: gira mentre scorri e mostra quello che la app tiene insieme">
            <Step icons={[operai]} title="Operai" text="Chi lavora in azienda, nella stessa app di tutto il resto." />
            <Step icons={[macchinari]} title="Macchinari" text="I mezzi dell'azienda, trattore compreso." />
            <Step icons={[costi, agevolazioni]} title="Costi e agevolazioni" text="Quanto si spende da una parte, le agevolazioni dall'altra." />
            <Step icons={[fornitori]} title="Fornitori locali" text="Una rubrica con i fornitori della zona." />
            <Step icons={[malattie]} title="Malattie delle colture" text="Riconoscerle è una delle funzioni dell'app." />
          </Story>
        </div>
      </section>

      <section className="line orange">
        <div className="box stack even">
          <Cut svg={schermate} />
          <div className="row phones">
            {['Schermata iniziale', 'Schermata dei costi', 'Riconoscimento di una foglia'].map((name) => (
              <div key={name}><div className="phone"><div>In attesa del rilascio beta</div></div><p>{name}</p></div>
            ))}
          </div>
        </div>
      </section>

      <section className="line">
        <div className="box stack even">
          <Cut svg={comeFunziona} />
          <p className="beta">In attesa del completamento della beta</p>
        </div>
      </section>

      <Next tone="orange" href="/classificatore">Classificatore della vite</Next>
      <Veil />
    </div>
  )
}
