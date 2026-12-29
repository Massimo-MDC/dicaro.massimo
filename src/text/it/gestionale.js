import titolo from '../../art/titolo-terra.svg?raw'
import cosaContiene from '../../art/cosa-contiene.svg?raw'
import schermate from '../../art/schermate.svg?raw'
import comeFunziona from '../../art/come-funziona.svg?raw'

export const t = {
  lang: 'it',
  art: { titolo, cosaContiene, schermate, comeFunziona },
  label3d: 'Trattore 3D guidato da Massimo. Si gira trascinando o con le frecce',
  title: 'Gestionale per aziende agricole',
  lead: "Un'app mobile per tenere in un posto solo il lavoro di un'azienda agricola. Nasce dalla mia, tra vigneti e uliveti.",
  state: 'In sviluppo',

  labelStory: 'Il trattore in 3D: gira mentre scorri e mostra quello che la app tiene insieme',
  steps: [
    ['Operai', 'Chi lavora in azienda, nella stessa app di tutto il resto.'],
    ['Macchinari', "I mezzi dell'azienda, trattore compreso."],
    ['Costi e agevolazioni', "Quanto si spende da una parte, le agevolazioni dall'altra."],
    ['Fornitori locali', 'Una rubrica con i fornitori della zona.'],
    ['Malattie delle colture', "Riconoscerle è una delle funzioni dell'app."],
  ],

  screens: ['Schermata iniziale', 'Schermata dei costi', 'Riconoscimento di una foglia'],
  screenWait: 'In attesa del rilascio beta',
  howWait: 'In attesa del completamento della beta',
  next: 'Classificatore della vite',
}
