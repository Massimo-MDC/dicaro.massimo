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
  intro: "I'm Massimo Di Caro. I study Computer Engineering & AI, develop software and run a farm in Sicily. Many of my projects start right there, from problems I run into while working in the vineyard.",
  see: 'View my projects',

  // Quattro mestieri, nello stesso ordine delle postazioni disegnate in lavori.svg
  jobs: [
    ['AI engineering', 'I build machine learning models, neural networks for computer vision and applications powered by LLMs.', 'Python, CNN, Transformer'],
    ['Data analysis', 'I analyze data, build models to find the insights that matter and turn them into practical marketing recommendations.', 'Python, pandas, scikit-learn, SQL'],
    ['Full stack web development', 'I work across the whole application, from APIs and databases to web and mobile interfaces.', 'FastAPI, PostgreSQL, Redis, Next.js, TypeScript, Flutter'],
    ['Cloud engineering', 'I bring applications to the cloud with containers, automated deployments, infrastructure as code and monitoring.', 'AWS, Docker, Kubernetes, CI/CD, Linux'],
  ],

  vite: {
    title: 'Grapevine disease classifier',
    text: 'A system that identifies grapevine diseases from photos of the leaves. I compared two approaches, classical machine learning and a convolutional neural network, on a problem I know well because I see it in my own vineyards.',
    tools: 'Computer vision, machine learning, CNN',
    button: 'Discover the classifier',
  },
  terra: {
    title: 'Farm management app',
    state: 'In development',
    text: 'A mobile app for managing workers, costs, subsidies and machinery. It also helps identify crop diseases.',
    button: 'Discover the app',
  },
  othersTitle: 'More projects on GitHub',
  others: [
    ['TicketFlow', 'Exam_Back-End_ticketflow', 'A back end for managing events and tickets, built in Java with Spring Boot.'],
    ['Hairbooker', 'Hairbooker', 'A React web app for booking barbershop appointments, built as an exam project.'],
    ['Task Manager', 'Task_Manager', 'A Java application for organizing tasks in columns.'],
  ],

  about: 'I am a software developer and a Computer Engineering & AI student. I also run vineyards and olive groves in Palma di Montechiaro, near Agrigento, in Sicily.',
  aboutMore: ['Working in the fields, I see first-hand how much crop diseases and treatment costs affect a farm. That experience led me to build the disease classifier and the farm management app.', 'I am available for remote work and open to relocating.'],

  workTitle: 'Experience',
  work: [
    ['Since 2025', 'Farm owner', 'I manage the vineyards, the olive groves and all day-to-day operations.'],
    ['November – December 2026', 'Software engineer, Empowerely', 'Remote contract role. I worked on the back end of a SaaS platform for monitoring psychosocial risks and preventing work-related stress, in compliance with the GDPR.'],
  ],
  studiesTitle: 'Education',
  studies: [
    ['2024 – present', 'BSc in Computer Engineering & Artificial Intelligence', 'EPICODE Institute of Technology. I am in the third year of a degree taught entirely in English.'],
    ['2025 – 2026', 'Technical diploma in IT and Telecommunications', 'I.I.S. G.B. Odierna. Completed while attending university.'],
    ['2019 – 2024', 'Scientific high school diploma, applied sciences track', 'I.I.S. G.B. Odierna.'],
  ],

  contact: ['Have a project in mind?', 'Get in touch'],
}
