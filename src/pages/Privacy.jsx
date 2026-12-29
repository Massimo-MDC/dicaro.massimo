import '../styles/privacy.css'
import titolo from '../art/privacy.svg?raw'
import { Art } from '../components/Art'
import { Legal, NavLink } from '../components/Link'
import { EMAIL, LINKEDIN } from '../links'

const Me = () => (EMAIL ? <a href={`mailto:${EMAIL}`}>{EMAIL}</a> : <a href={LINKEDIN}>LinkedIn</a>)

export function Privacy() {
  return (
    <div className="page">
      <main className="privacy">
        <nav className="top" aria-label="Principale"><NavLink href="/">Torna alla home</NavLink></nav>
        <h1><Art svg={titolo} /></h1>
        <p className="short">Questo sito non usa cookie, non fa statistiche sulle visite e non ha moduli da compilare.</p>

        <section>
          <h2>Chi tratta i dati</h2>
          <div><p>Il titolare del trattamento è Massimo Di Caro, Palma di Montechiaro (AG). Per qualsiasi domanda puoi scrivermi: <Me />.</p></div>
        </section>
        <section>
          <h2>Quando visiti il sito</h2>
          <div>
            <p>Il sito è ospitato da Vercel Inc., negli Stati Uniti. Per mostrarti le pagine e proteggere il servizio, Vercel tratta alcuni dati tecnici: il tuo indirizzo IP, la zona approssimativa che ne ricava e le informazioni sul dispositivo e sul browser.</p>
            <p>La base giuridica è il legittimo interesse ad avere un sito che funziona ed è sicuro. Vercel dichiara di conservare i dati per il tempo minimo necessario e di aderire al Data Privacy Framework tra Unione europea e Stati Uniti. I dettagli sono nella <a href="https://vercel.com/legal/privacy-notice">sua informativa</a>.</p>
          </div>
        </section>
        <section>
          <h2>Quando mi scrivi</h2>
          <div>
            <p>Se mi contatti, uso il tuo indirizzo e quello che mi scrivi solo per risponderti. La base giuridica è la tua richiesta o, se non riguarda un possibile lavoro insieme, il legittimo interesse a risponderti.</p>
            <p>Conservo i messaggi per il tempo che serve a gestire la richiesta. Se nasce una collaborazione, li tengo per il tempo previsto dalla legge. Non li cedo a nessuno.</p>
          </div>
        </section>
        <section>
          <h2>I link ad altri siti</h2>
          <div><p>GitHub, LinkedIn e Kaggle hanno le loro regole sulla privacy, che valgono da quando apri il link.</p></div>
        </section>
        <section>
          <h2>I tuoi diritti</h2>
          <div>
            <p>Puoi chiedermi di vedere, correggere, cancellare o ricevere i tuoi dati, di limitarne l'uso, oppure opporti al trattamento. Basta un messaggio.</p>
            <p>Se pensi che i tuoi dati non siano trattati bene, puoi fare reclamo al <a href="https://www.garanteprivacy.it">Garante per la protezione dei dati personali</a>.</p>
          </div>
        </section>
        <section>
          <h2>Ultimo aggiornamento</h2>
          <div><p>29 dicembre 2026</p></div>
        </section>
      </main>
      <Legal />
    </div>
  )
}
