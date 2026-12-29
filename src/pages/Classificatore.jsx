import { Fragment, useEffect } from 'react'
import '../styles/project.css'
import fogliaHero from '../art/foglia-hero.svg?raw'
import fogliaRacconto from '../art/foglia-racconto.svg?raw'
import misure from '../art/misure.svg?raw'
import confine from '../art/confine.svg?raw'
import filtri from '../art/filtri.svg?raw'
import rete from '../art/rete.svg?raw'
import blackrot from '../assets/blackrot.jpg'
import esca from '../assets/esca.jpg'
import blight from '../assets/blight.jpg'
import sana from '../assets/sana.jpg'
import prima from '../assets/prima.jpg'
import dopo from '../assets/dopo.jpg'
import { Button } from '../components/Link'
import { Cut, Duo, Intro, Next, Opening, Shot, Step, Story } from '../components/Project'
import { Page } from '../components/Page'
import { Veil } from '../components/Veil'
import { CLASSIFIER_REPO } from '../links'
import { projectMotion } from '../motion/project'
import { leaf } from '../scenes/leaf'

const DATASET = 'https://www.kaggle.com/datasets/rm1000/grape-disease-dataset-original'
// Foto giuste e foto totali, nello stesso ordine di `leaves` nei testi
const RESULTS = [[471, 472], [480, 480], [430, 430], [423, 423]]
const DRAWINGS = { 1: [misure, confine], 2: [filtri, rete] }

export function Classificatore({ t }) {
  useEffect(() => projectMotion(leaf), [])

  return (
    <Page lang={t.lang} page="vite">
      <Opening tone="orange" next="terra" title={t.art.titolo} flat={fogliaHero} label={t.label3d} />
      <Intro title={t.title}>
        <p className="lead">{t.lead}</p>
        <p className="strong">Python, PyTorch, YOLOv8, scikit-learn, FastAPI, Streamlit</p>
        <Button href={CLASSIFIER_REPO}>{t.code}</Button>
      </Intro>

      <section className="line">
        <div className="box stack">
          <Cut svg={t.art.leFoglie} />
          <p className="par">{t.photos}</p>
          <div className="row photos">
            {[blackrot, esca, blight, sana].map((src, i) => <Shot key={src} src={src} alt={t.leaves[i][1]}>{t.leaves[i][0]}</Shot>)}
          </div>
          <p>{t.source[0]} <a href={DATASET}>Grapevine Disease Dataset</a> {t.source[1]}</p>
        </div>
      </section>

      <section className="line">
        <div className="box stack">
          <Cut svg={t.art.dueStrade} />
          <Story flat={fogliaRacconto} label={t.labelStory}>
            {t.steps.map(([title, text, duo], i) => (
              <Step key={title} title={title} text={text}>{duo && <Duo items={duo.map((caption, n) => [DRAWINGS[i][n], caption])} />}</Step>
            ))}
          </Story>
        </div>
      </section>

      <section className="line peach">
        <div className="box halves">
          <div>
            <Cut svg={t.art.leMacchie} />
            <p className="par">{t.spots1}</p>
            <p className="par">{t.spots2}</p>
          </div>
          <div className="pair">
            <Shot src={prima} height={509} alt={t.before.alt}>{t.before.text}</Shot>
            <Shot src={dopo} height={509} alt={t.after.alt}>{t.after.text}</Shot>
          </div>
        </div>
      </section>

      <section className="line orange">
        <div className="box stack">
          <Cut svg={t.art.risultati} />
          <div className="nums">
            {t.numbers.map(([value, name, text], i) => <div key={name} className={i ? 'num peach' : 'num'}><b>{value}</b><h3>{name}</h3><p>{text}</p></div>)}
          </div>
          <div className="detail">
            <table>
              <caption>{t.table}</caption>
              <tbody>{RESULTS.map(([right, all], i) => <tr key={i}><th scope="row">{t.leaves[i][0]}</th><td>{`${right} ${t.outOf} ${all}`}</td></tr>)}</tbody>
            </table>
            <div>
              {t.notes.map(([title, text]) => <Fragment key={title}><h3 className="h-small">{title}</h3><p>{text}</p></Fragment>)}
            </div>
          </div>
        </div>
      </section>

      <section className="line">
        <div className="box stack">
          <Cut svg={t.art.iLimiti} width={640} />
          <div className="limits">{t.limits.map(([title, text]) => <div key={title}><h3 className="h-small">{title}</h3><p>{text}</p></div>)}</div>
        </div>
      </section>

      <section className="line">
        <div className="box halves learned">
          <h3 className="h-step">{t.learnedTitle}</h3>
          <div>
            <p className="par">{t.learned1}</p>
            <p className="par">{t.learned2}</p>
            <Button href={CLASSIFIER_REPO}>{t.code}</Button>
          </div>
        </div>
      </section>

      <Next tone="peach" to="terra">{t.next}</Next>
      <Veil />
    </Page>
  )
}
