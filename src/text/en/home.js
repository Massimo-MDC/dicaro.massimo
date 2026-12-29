import cosaLargo from '../../art/en/cosa-faccio-largo.svg?raw'
import cosaAlto from '../../art/en/cosa-faccio-alto.svg?raw'
import progettiLargo from '../../art/en/progetti-largo.svg?raw'
import progettiAlto from '../../art/en/progetti-alto.svg?raw'
import viteLargo from '../../art/en/vite-largo.svg?raw'
import viteAlto from '../../art/en/vite-alto.svg?raw'
import terraLargo from '../../art/en/terra-largo.svg?raw'
import terraAlto from '../../art/en/terra-alto.svg?raw'
import chiLargo from '../../art/en/chi-sono-largo.svg?raw'
import chiAlto from '../../art/en/chi-sono-alto.svg?raw'

export const t = {
  lang: 'en',
  art: { cosaLargo, cosaAlto, progettiLargo, progettiAlto, viteLargo, viteAlto, terraLargo, terraAlto, chiLargo, chiAlto },
  labels: {
    hero: 'The name Massimo in giant orange letters, with Massimo drawn in three poses: carrying a stack of windows, working on a laptop on a cloud, high-fiving a robot',
    jobs: 'Massimo walks between four stations: a robot, a chart, a stack of windows and a cloud with three servers',
    desk: 'Portrait of Massimo at the desk, with the robot and a mug',
    ciao: 'Ciao, with Massimo waving from behind the O',
  },
  menu: [['what-i-do', 'What I do'], ['projects', 'Projects'], ['about', 'About me'], ['contact', 'Contact']],
  skillsLabel: 'Skills',
  skills: ['Data analysis', 'Software development', 'Full stack web development', 'Machine learning', 'Deep learning', 'Computer vision', 'AWS'],

  title: 'AI engineer and software developer',
  intro: "I'm Massimo Di Caro. I study Computer Engineering & AI, build software and run a farm in Sicily. Many of my projects start there, between the rows of vines.",
  see: 'See the projects',

  // Quattro mestieri, nello stesso ordine delle postazioni disegnate in lavori.svg
  jobs: [
    ['AI engineering', 'Classic machine learning, neural networks for computer vision, LLMs.', 'Python, CNN, Transformer'],
    ['Data analysis', 'I explore data and build models to understand what it says, then turn that into concrete marketing proposals.', 'Python, pandas, scikit-learn, SQL'],
    ['Full stack web development', 'APIs and databases on one side, web and mobile interfaces on the other.', 'FastAPI, PostgreSQL, Redis, Next.js, TypeScript, Flutter'],
    ['Cloud engineering', 'Containers, automated releases, infrastructure as code, monitoring.', 'AWS, Docker, Kubernetes, CI/CD, Linux'],
  ],

  vite: {
    title: 'Vine disease classifier',
    text: 'It recognizes diseases from photos of the leaves. I compared two approaches, classic machine learning and a convolutional neural network, on a problem I meet in my own vineyards.',
    tools: 'Computer vision, machine learning, CNN',
    button: 'Explore the classifier',
  },
  terra: {
    title: 'Farm management app',
    state: 'In development',
    text: 'A mobile app for workers, costs, subsidies and machinery. It also recognizes crop diseases.',
    button: 'Explore the farm app',
  },
  othersTitle: 'More projects on GitHub',
  others: [
    ['TicketFlow', 'Exam_Back-End_ticketflow', 'Back end for events and ticketing, in Java and Spring Boot.'],
    ['Hairbooker', 'Hairbooker', 'Web app for booking a barber shop, in React. Exam project.'],
    ['Task Manager', 'Task_Manager', 'Task management in columns, in Java.'],
  ],

  about: 'I build software, study Computer Engineering & AI, and run vineyards and olive groves in Palma di Montechiaro, in the province of Agrigento, Sicily.',
  aboutMore: ['I see crop diseases and the cost of treatments first-hand in the field: that is where my computer vision projects and the farm app come from.', 'I am available for remote work and open to relocation.'],

  workTitle: 'Work',
  work: [
    ['Since 2025', 'Farm owner', 'I run vineyards, olive groves and all day-to-day operations.'],
    ['November – December 2026', 'Software engineer, Empowerely', 'Contract work, remote. I worked on the back end of the SaaS platform that monitors psychosocial risks and helps prevent work-related stress, with the data protection required by the GDPR.'],
  ],
  studiesTitle: 'Education',
  studies: [
    ['Since 2024, ongoing', 'BSc in Computer Engineering & Artificial Intelligence', 'EPICODE Institute of Technology, third year, taught entirely in English.'],
    ['2025 – 2026', 'Technical diploma in IT and Telecommunications', 'I.I.S. G.B. Odierna, alongside university.'],
    ['2019 – 2024', 'High school diploma, applied sciences', 'I.I.S. G.B. Odierna.'],
  ],

  contact: ['Have a project?', 'Write to me'],
}
