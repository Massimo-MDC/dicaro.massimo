import { useEffect } from 'react'
import '../styles/project.css'
import titolo from '../art/titolo-vite.svg?raw'
import fogliaHero from '../art/foglia-hero.svg?raw'
import fogliaRacconto from '../art/foglia-racconto.svg?raw'
import leFoglie from '../art/le-foglie.svg?raw'
import dueStrade from '../art/due-strade.svg?raw'
import misure from '../art/misure.svg?raw'
import confine from '../art/confine.svg?raw'
import filtri from '../art/filtri.svg?raw'
import rete from '../art/rete.svg?raw'
import leMacchie from '../art/le-macchie.svg?raw'
import risultati from '../art/risultati.svg?raw'
import iLimiti from '../art/i-limiti.svg?raw'
import blackrot from '../assets/blackrot.jpg'
import esca from '../assets/esca.jpg'
import blight from '../assets/blight.jpg'
import sana from '../assets/sana.jpg'
import prima from '../assets/prima.jpg'
import dopo from '../assets/dopo.jpg'
import { Button } from '../components/Link'
import { Cut, Duo, Intro, Next, Opening, Shot, Step, Story } from '../components/Project'
import { Veil } from '../components/Veil'
import { CLASSIFIER_REPO } from '../links'
import { projectMotion } from '../motion/project'
import { leaf } from '../scenes/leaf'

const DATASET = 'https://www.kaggle.com/datasets/rm1000/grape-disease-dataset-original'
const RESULTS = [['Black rot', 471, 472], ['Esca', 480, 480], ['Leaf blight', 430, 430], ['Foglia sana', 423, 423]]
const LIMITS = [
  ['Foto ordinate, non da campo', 'Le foglie sono singole, su sfondo chiaro, e alcune foto sono copie specchiate o ruotate. In vigna, con luce e sfondo diversi, il risultato può scendere: va ancora misurato.'],
  ['Riquadri creati in automatico', 'Il punteggio di YOLOv8 è calcolato sui riquadri delle mie regole di colore, non su quelli di un esperto.'],
  ['Foto intere e ritagli', 'Il 99,9% vale sulla foto intera. Nel sistema completo la rete vede ritagli piccoli, e lì può confondersi di più.'],
  ['Un aiuto, non una diagnosi', 'Segnala le foglie da guardare. La decisione su come trattarle resta a un agronomo.'],
]

export function Classificatore() {
  useEffect(() => projectMotion(leaf), [])

  return (
    <div className="page">
      <Opening tone="orange" next="/gestionale" title={titolo} flat={fogliaHero} label="Foglia di vite macchiata e grappolo in 3D, con un mirino che la legge. Si gira trascinando o con le frecce" />
      <Intro title="Classificatore di malattie della vite">
        <p className="lead">Da una foto trova le macchie sulla foglia e dice di quale malattia si tratta. Serve a segnalare presto le foglie sospette, prima del controllo di un agronomo.</p>
        <p className="strong">Python, PyTorch, YOLOv8, scikit-learn, FastAPI, Streamlit</p>
        <Button href={CLASSIFIER_REPO}>Guarda il codice su GitHub</Button>
      </Intro>

      <section className="line">
        <div className="box stack">
          <Cut svg={leFoglie} />
          <p className="par">Ho lavorato su 9.027 foto divise in quattro gruppi: tre malattie e le foglie sane.</p>
          <div className="row photos">
            <Shot src={blackrot} alt="Foglia di vite con macchie tonde marroni">Black rot</Shot>
            <Shot src={esca} alt="Foglia di vite con macchie rossastre allungate">Esca</Shot>
            <Shot src={blight} alt="Foglia di vite ingiallita con bordi secchi e macchie scure">Leaf blight</Shot>
            <Shot src={sana} alt="Foglia di vite verde senza macchie">Foglia sana</Shot>
          </div>
          <p>Foto dal <a href={DATASET}>Grapevine Disease Dataset</a> su Kaggle.</p>
        </div>
      </section>

      <section className="line">
        <div className="box stack">
          <Cut svg={dueStrade} />
          <Story flat={fogliaRacconto} label="La stessa foglia in 3D: gira mentre scorri e mostra la foto, le caratteristiche misurate, i filtri della rete e le macchie trovate">
            <Step title="Si parte da una foto" text="Ho risolto lo stesso problema in due modi, per capire quanto il deep learning fa davvero meglio." />
            <Step title="Machine learning classico" text="Decido io cosa misurare: forma, trama e colore. Poi un modello SVM impara a separare le malattie.">
              <Duo items={[[misure, 'Forma, trama e colore'], [confine, 'Il modello traccia il confine']]} />
            </Step>
            <Step title="Rete neurale convoluzionale" text="EfficientNet-B0 parte da ciò che ha imparato su ImageNet. Io la riaddestro sulle foglie di vite.">
              <Duo items={[[filtri, 'I filtri cercano forme e macchie'], [rete, 'La rete sceglie la classe']]} />
            </Step>
            <Step title="Prima trova, poi riconosce" text="Nel sistema completo YOLOv8 cerca le macchie e ritaglia ognuna. EfficientNet guarda il ritaglio e dà il nome alla malattia." />
          </Story>
        </div>
      </section>

      <section className="line peach">
        <div className="box halves">
          <div>
            <Cut svg={leMacchie} />
            <p className="par">Nessuno aveva segnato le macchie sulle foto. Ho scritto regole di colore che isolano la foglia e cercano i punti marrone scuro.</p>
            <p className="par">I riquadri ottenuti così sono diventati gli esempi per addestrare YOLOv8.</p>
          </div>
          <div className="pair">
            <Shot src={prima} height={509} alt="Foglia isolata dallo sfondo, con macchie marroni">La foglia isolata</Shot>
            <Shot src={dopo} height={509} alt="La stessa foglia con nove riquadri gialli attorno alle macchie trovate">I riquadri trovati dalle regole</Shot>
          </div>
        </div>
      </section>

      <section className="line orange">
        <div className="box stack">
          <Cut svg={risultati} />
          <div className="nums">
            <div className="num"><b>99,9%</b><h3>Rete neurale</h3><p>Un solo errore su 1.805 foto di test.</p></div>
            <div className="num peach"><b>Circa 90%</b><h3>Machine learning classico</h3><p>Valore indicativo del modello di confronto, sulle stesse quattro classi.</p></div>
          </div>
          <div className="detail">
            <table>
              <caption>Foto riconosciute dalla rete, classe per classe</caption>
              <tbody>{RESULTS.map(([name, right, all]) => <tr key={name}><th scope="row">{name}</th><td>{`${right} su ${all}`}</td></tr>)}</tbody>
            </table>
            <div>
              <h3 className="h-small">L'unico errore</h3>
              <p>Una foglia con black rot scambiata per esca, due malattie che lasciano macchie simili.</p>
              <h3 className="h-small">Trovare le macchie è più difficile</h3>
              <p>YOLOv8 arriva a 0,74 di mAP@50, un punteggio da 0 a 1 che tiene conto delle macchie trovate e di quelle sbagliate.</p>
            </div>
          </div>
        </div>
      </section>

      <section className="line">
        <div className="box stack">
          <Cut svg={iLimiti} width={640} />
          <div className="limits">{LIMITS.map(([title, text]) => <div key={title}><h3 className="h-small">{title}</h3><p>{text}</p></div>)}</div>
        </div>
      </section>

      <section className="line">
        <div className="box halves wide-gap">
          <div>
            <h3 className="h-step">Cosa ho imparato</h3>
            <p className="par">Il sistema più solido non è un modello solo. Le regole classiche bastano per isolare la foglia, le reti servono dove le malattie si assomigliano.</p>
            <p className="par">I prossimi passi: foto scattate in campo, macchie segnate da una persona e una rete addestrata sui ritagli.</p>
            <Button href={CLASSIFIER_REPO}>Guarda il codice su GitHub</Button>
          </div>
          {/* Qui va la schermata della demo: metti l'immagine in src/assets e sostituisci il riquadro con <img> */}
          <div className="slot">Schermata della demo con una foglia analizzata</div>
        </div>
      </section>

      <Next tone="peach" href="/gestionale">Gestionale agricolo</Next>
      <Veil />
    </div>
  )
}
