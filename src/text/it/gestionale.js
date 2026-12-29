import titolo from '../../art/titolo-terra.svg?raw'
import cosaContiene from '../../art/cosa-contiene.svg?raw'
import schermate from '../../art/schermate.svg?raw'
import comeFunziona from '../../art/come-funziona.svg?raw'

export const t = {
  lang: 'it',
  art: { titolo, cosaContiene, schermate, comeFunziona },
  label3d: 'Trattore 3D guidato da Massimo. Si gira trascinando o con le frecce',
  title: 'Gestionale per aziende agricole',
  lead: "Un'app mobile che riunisce in un unico posto tutto ciò che serve per gestire un'azienda agricola. L'idea nasce dalla mia esperienza tra vigneti e uliveti.",
  state: 'In sviluppo',

  labelStory: 'Il trattore in 3D: gira mentre scorri e mostra le funzioni dell\'app',
  steps: [
    ['Operai', 'Gestisci le persone che lavorano in azienda.'],
    ['Macchinari', "Hai un elenco dei mezzi dell'azienda, trattore compreso."],
    ['Costi e agevolazioni', 'Tieni insieme le spese e le agevolazioni dell\'azienda.'],
    ['Fornitori locali', 'Trovi i contatti dei fornitori della tua zona in una rubrica.'],
    ['Malattie delle colture', "L'app ti aiuta a riconoscere le malattie delle colture."],
  ],

  screens: ['Schermata iniziale', 'Schermata dei costi', 'Riconoscimento di una foglia'],
  screenWait: 'In attesa del rilascio beta',
  howWait: 'In attesa del completamento della beta',
  next: 'Classificatore di malattie della vite',
}
