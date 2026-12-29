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
  intro: "Sono Massimo Di Caro. Studio Computer Engineering & AI, sviluppo software e mando avanti un'azienda agricola in Sicilia. Molti dei miei progetti nascono lì, tra i filari.",
  see: 'Guarda i progetti',

  // Quattro mestieri, nello stesso ordine delle postazioni disegnate in lavori.svg
  jobs: [
    ['AI engineering', 'Machine learning classico, reti neurali per la computer vision, LLM.', 'Python, CNN, Transformer'],
    ['Analisi dati', 'Esploro i dati e costruisco modelli per capire cosa raccontano, poi ne ricavo proposte concrete per il marketing.', 'Python, pandas, scikit-learn, SQL'],
    ['Sviluppo web full stack', "API e database da una parte, interfacce web e mobile dall'altra.", 'FastAPI, PostgreSQL, Redis, Next.js, TypeScript, Flutter'],
    ['Cloud engineering', 'Container, rilasci automatici, infrastruttura come codice, monitoraggio.', 'AWS, Docker, Kubernetes, CI/CD, Linux'],
  ],

  vite: {
    title: 'Classificatore di malattie della vite',
    text: 'Riconosce le malattie dalle foto delle foglie. Ho messo a confronto due strade, il machine learning classico e una rete neurale convoluzionale, su un problema che incontro nei miei vigneti.',
    tools: 'Computer vision, machine learning, CNN',
    button: 'Scopri il classificatore',
  },
  terra: {
    title: 'Gestionale per aziende agricole',
    state: 'In sviluppo',
    text: 'App mobile per operai, costi, agevolazioni e macchinari. Riconosce anche le malattie delle colture.',
    button: 'Scopri il gestionale',
  },
  othersTitle: 'Altri progetti su GitHub',
  others: [
    ['TicketFlow', 'Exam_Back-End_ticketflow', 'Back-end per eventi e biglietteria, in Java e Spring Boot.'],
    ['Hairbooker', 'Hairbooker', "Web app per prenotare in un barber shop, in React. Progetto d'esame."],
    ['Task Manager', 'Task_Manager', 'Gestione delle attività a colonne, in Java.'],
  ],

  about: 'Sviluppo software, studio Computer Engineering & AI e gestisco vigneti e uliveti a Palma di Montechiaro, in provincia di Agrigento.',
  aboutMore: ['Le malattie delle colture e i costi dei trattamenti li vedo sul campo: da lì partono i miei progetti di computer vision e il gestionale.', 'Sono disponibile da remoto e al trasferimento.'],

  workTitle: 'Lavoro',
  work: [
    ['Dal 2025', 'Titolare di azienda agricola', 'Gestisco vigneti, uliveti e tutte le attività operative.'],
    ['Novembre – dicembre 2026', 'Software engineer, Empowerely', 'Collaborazione a contratto, da remoto. Ho lavorato al back-end della piattaforma SaaS per monitorare i rischi psicosociali e prevenire lo stress da lavoro, con la protezione dei dati richiesta dal GDPR.'],
  ],
  studiesTitle: 'Studi',
  studies: [
    ['Dal 2024, in corso', 'BSc in Computer Engineering & Artificial Intelligence', 'EPICODE Institute of Technology, terzo anno, interamente in inglese.'],
    ['2025 – 2026', 'Diploma tecnico in Informatica e Telecomunicazioni', "I.I.S. G.B. Odierna, in parallelo all'università."],
    ['2019 – 2024', 'Liceo scientifico, scienze applicate', 'I.I.S. G.B. Odierna.'],
  ],

  contact: ['Hai un progetto?', 'Scrivimi'],
}
