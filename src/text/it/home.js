import cosaLargo from '../../art/cosa-faccio-largo.svg?raw'
import cosaAlto from '../../art/cosa-faccio-alto.svg?raw'
import progettiLargo from '../../art/progetti-largo.svg?raw'
import progettiAlto from '../../art/progetti-alto.svg?raw'
import viteLargo from '../../art/vite-largo.svg?raw'
import viteAlto from '../../art/vite-alto.svg?raw'
import terraLargo from '../../art/terra-largo.svg?raw'
import terraAlto from '../../art/terra-alto.svg?raw'
import chiLargo from '../../art/chi-sono-largo.svg?raw'
import chiAlto from '../../art/chi-sono-alto.svg?raw'

export const t = {
  lang: 'it',
  art: { cosaLargo, cosaAlto, progettiLargo, progettiAlto, viteLargo, viteAlto, terraLargo, terraAlto, chiLargo, chiAlto },
  menu: [['cosa-faccio', 'Cosa faccio'], ['progetti', 'Progetti'], ['chi-sono', 'Chi sono'], ['contatti', 'Contatti']],
  skillsLabel: 'Competenze',
  skills: ['Analisi dati', 'Sviluppo software', 'Sviluppo web full stack', 'Machine learning', 'Deep learning', 'Computer vision', 'AWS'],

  title: 'AI engineer e sviluppatore software',
  intro: "Mi chiamo Massimo Di Caro. Studio Computer Engineering & AI, sviluppo software e gestisco un'azienda agricola in Sicilia. Molti dei miei progetti nascono proprio lì, da problemi che incontro lavorando in vigna.",
  see: 'Guarda i progetti',

  // Quattro mestieri, nello stesso ordine delle postazioni disegnate in lavori.svg
  jobs: [
    ['AI engineering', 'Sviluppo modelli di machine learning, reti neurali per la computer vision e applicazioni basate su LLM.', 'Python, CNN, Transformer'],
    ['Analisi dati', 'Analizzo i dati, costruisco modelli per trovare le informazioni utili e le trasformo in proposte concrete per il marketing.', 'Python, pandas, scikit-learn, SQL'],
    ['Sviluppo web full stack', 'Mi occupo di tutta l\'applicazione: API e database, ma anche interfacce web e mobile.', 'FastAPI, PostgreSQL, Redis, Next.js, TypeScript, Flutter'],
    ['Cloud engineering', 'Porto le applicazioni in cloud con container, rilasci automatici, infrastruttura come codice e monitoraggio.', 'AWS, Docker, Kubernetes, CI/CD, Linux'],
  ],

  vite: {
    title: 'Classificatore di malattie della vite',
    text: 'Un sistema che riconosce le malattie della vite dalle foto delle foglie. Ho confrontato due approcci, il machine learning classico e una rete neurale convoluzionale, su un problema che conosco bene perché lo vedo nei miei vigneti.',
    tools: 'Computer vision, machine learning, CNN',
    button: 'Scopri il classificatore',
  },
  terra: {
    title: 'Gestionale per aziende agricole',
    state: 'In sviluppo',
    text: "Un'app mobile per gestire operai, costi, agevolazioni e macchinari. Aiuta anche a riconoscere le malattie delle colture.",
    button: 'Scopri il gestionale',
  },
  othersTitle: 'Altri progetti su GitHub',
  others: [
    ['TicketFlow', 'Exam_Back-End_ticketflow', 'Back-end per la gestione di eventi e biglietti, sviluppato in Java con Spring Boot.'],
    ['Hairbooker', 'Hairbooker', "Web app in React per prenotare un appuntamento dal barbiere, realizzata come progetto d'esame."],
    ['Task Manager', 'Task_Manager', 'Applicazione in Java per organizzare le attività in colonne.'],
  ],

  about: 'Sono uno sviluppatore software e studio Computer Engineering & AI. Gestisco anche vigneti e uliveti a Palma di Montechiaro, in provincia di Agrigento.',
  aboutMore: ['Lavorando in campagna vedo da vicino quanto pesano le malattie delle colture e i costi dei trattamenti. Da questa esperienza sono nati il classificatore di malattie e il gestionale agricolo.', 'Sono disponibile a lavorare da remoto e a trasferirmi.'],

  workTitle: 'Esperienze',
  work: [
    ['Dal 2025', 'Titolare di azienda agricola', "Gestisco i vigneti, gli uliveti e tutte le attività operative dell'azienda."],
    ['Novembre – dicembre 2026', 'Software engineer, Empowerely', 'Collaborazione a contratto, da remoto. Ho lavorato al back-end di una piattaforma SaaS per monitorare i rischi psicosociali e prevenire lo stress da lavoro, nel rispetto del GDPR.'],
  ],
  studiesTitle: 'Formazione',
  studies: [
    ['Dal 2024, in corso', 'BSc in Computer Engineering & Artificial Intelligence', 'EPICODE Institute of Technology. Frequento il terzo anno di un corso interamente in inglese.'],
    ['2025 – 2026', 'Diploma tecnico in Informatica e Telecomunicazioni', "I.I.S. G.B. Odierna. Conseguito mentre frequentavo l'università."],
    ['2019 – 2024', 'Diploma di liceo scientifico, opzione scienze applicate', 'I.I.S. G.B. Odierna.'],
  ],

  contact: ['Hai un progetto?', 'Scrivimi'],
}
