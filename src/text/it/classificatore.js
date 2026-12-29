import titolo from '../../art/titolo-vite.svg?raw'
import leFoglie from '../../art/le-foglie.svg?raw'
import dueStrade from '../../art/due-strade.svg?raw'
import leMacchie from '../../art/le-macchie.svg?raw'
import risultati from '../../art/risultati.svg?raw'
import iLimiti from '../../art/i-limiti.svg?raw'

export const t = {
  lang: 'it',
  art: { titolo, leFoglie, dueStrade, leMacchie, risultati, iLimiti },
  label3d: 'Foglia di vite macchiata e grappolo in 3D, con un mirino che la legge. Si gira trascinando o con le frecce',
  title: 'Classificatore di malattie della vite',
  lead: 'Da una foto trova le macchie sulla foglia e dice di quale malattia si tratta. Serve a segnalare presto le foglie sospette, prima del controllo di un agronomo.',
  code: 'Guarda il codice su GitHub',
  photos: 'Ho lavorato su 9.027 foto divise in quattro gruppi: tre malattie e le foglie sane.',
  leaves: [
    ['Black rot', 'Foglia di vite con macchie tonde marroni'],
    ['Esca', 'Foglia di vite con macchie rossastre allungate'],
    ['Leaf blight', 'Foglia di vite ingiallita con bordi secchi e macchie scure'],
    ['Foglia sana', 'Foglia di vite verde senza macchie'],
  ],
  source: ['Foto dal', 'su Kaggle.'],

  labelStory: 'La stessa foglia in 3D: gira mentre scorri e mostra la foto, le caratteristiche misurate, i filtri della rete e le macchie trovate',
  steps: [
    ['Si parte da una foto', 'Ho risolto lo stesso problema in due modi, per capire quanto il deep learning fa davvero meglio.'],
    ['Machine learning classico', 'Decido io cosa misurare: forma, trama e colore. Poi un modello SVM impara a separare le malattie.', ['Forma, trama e colore', 'Il modello traccia il confine']],
    ['Rete neurale convoluzionale', 'EfficientNet-B0 parte da ciò che ha imparato su ImageNet. Io la riaddestro sulle foglie di vite.', ['I filtri cercano forme e macchie', 'La rete sceglie la classe']],
    ['Prima trova, poi riconosce', 'Nel sistema completo YOLOv8 cerca le macchie e ritaglia ognuna. EfficientNet guarda il ritaglio e dà il nome alla malattia.'],
  ],

  spots1: 'Nessuno aveva segnato le macchie sulle foto. Ho scritto regole di colore che isolano la foglia e cercano i punti marrone scuro.',
  spots2: 'I riquadri ottenuti così sono diventati gli esempi per addestrare YOLOv8.',
  before: { text: 'La foglia isolata', alt: 'Foglia isolata dallo sfondo, con macchie marroni' },
  after: { text: 'I riquadri trovati dalle regole', alt: 'La stessa foglia con nove riquadri gialli attorno alle macchie trovate' },

  numbers: [
    ['99,9%', 'Rete neurale', 'Un solo errore su 1.805 foto di test.'],
    ['Circa 90%', 'Machine learning classico', 'Valore indicativo del modello di confronto, sulle stesse quattro classi.'],
  ],
  table: 'Foto riconosciute dalla rete, classe per classe',
  outOf: 'su',
  notes: [
    ["L'unico errore", 'Una foglia con black rot scambiata per esca, due malattie che lasciano macchie simili.'],
    ['Trovare le macchie è più difficile', 'YOLOv8 arriva a 0,74 di mAP@50, un punteggio da 0 a 1 che tiene conto delle macchie trovate e di quelle sbagliate.'],
  ],

  limits: [
    ['Foto ordinate, non da campo', 'Le foglie sono singole, su sfondo chiaro, e alcune foto sono copie specchiate o ruotate. In vigna, con luce e sfondo diversi, il risultato può scendere: va ancora misurato.'],
    ['Riquadri creati in automatico', 'Il punteggio di YOLOv8 è calcolato sui riquadri delle mie regole di colore, non su quelli di un esperto.'],
    ['Foto intere e ritagli', 'Il 99,9% vale sulla foto intera. Nel sistema completo la rete vede ritagli piccoli, e lì può confondersi di più.'],
    ['Un aiuto, non una diagnosi', 'Segnala le foglie da guardare. La decisione su come trattarle resta a un agronomo.'],
  ],

  learnedTitle: 'Cosa ho imparato',
  learned1: 'Il sistema più solido non è un modello solo. Le regole classiche bastano per isolare la foglia, le reti servono dove le malattie si assomigliano.',
  learned2: 'I prossimi passi: foto scattate in campo, macchie segnate da una persona e una rete addestrata sui ritagli.',
  next: 'Gestionale agricolo',
}
