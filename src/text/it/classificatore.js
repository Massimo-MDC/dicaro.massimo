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
  lead: 'A partire da una foto, il sistema individua le macchie sulla foglia e riconosce la malattia. Serve a segnalare in anticipo le foglie sospette, che poi vanno controllate da un agronomo.',
  code: 'Guarda il codice su GitHub',
  photos: 'Ho lavorato su 9.027 foto divise in quattro classi: tre malattie e le foglie sane.',
  leaves: [
    ['Black rot', 'Foglia di vite con macchie tonde marroni'],
    ['Esca', 'Foglia di vite con macchie rossastre allungate'],
    ['Leaf blight', 'Foglia di vite ingiallita con bordi secchi e macchie scure'],
    ['Foglia sana', 'Foglia di vite verde senza macchie'],
  ],
  source: ['Le foto provengono dal', 'pubblicato su Kaggle.'],

  labelStory: 'La stessa foglia in 3D: gira mentre scorri e mostra la foto, le caratteristiche misurate, i filtri della rete e le macchie trovate',
  steps: [
    ['Il punto di partenza è una foto', 'Ho affrontato lo stesso problema in due modi diversi, per capire quali vantaggi offre davvero il deep learning.'],
    ['Machine learning classico', 'In questo approccio scelgo io le caratteristiche da misurare: forma, trama e colore. Un modello SVM impara poi a distinguere le malattie in base a questi valori.', ['Si misurano forma, trama e colore', 'Il modello separa le classi']],
    ['Rete neurale convoluzionale', 'Qui è la rete a imparare quali dettagli contano. Sono partito da EfficientNet-B0, già addestrata su ImageNet, e l\'ho riaddestrata sulle foglie di vite.', ['I filtri cercano forme e macchie', 'La rete sceglie la classe']],
    ['Il sistema completo', 'I modelli lavorano in due passaggi: YOLOv8 individua le macchie e le ritaglia, poi EfficientNet analizza ogni ritaglio e riconosce la malattia.'],
  ],

  spots1: 'Nelle foto originali le macchie non erano segnate. Ho quindi scritto delle regole basate sul colore, che isolano la foglia dallo sfondo e cercano le zone marrone scuro.',
  spots2: 'I riquadri ottenuti in questo modo sono diventati gli esempi con cui ho addestrato YOLOv8.',
  before: { text: 'La foglia isolata dallo sfondo', alt: 'Foglia isolata dallo sfondo, con macchie marroni' },
  after: { text: 'Le macchie individuate dalle regole', alt: 'La stessa foglia con nove riquadri gialli attorno alle macchie trovate' },

  numbers: [
    ['99,9%', 'Rete neurale', 'La rete ha sbagliato una sola foto di test su 1.805.'],
    ['Circa 90%', 'Machine learning classico', 'È il valore indicativo del modello SVM, sulle stesse quattro classi.'],
  ],
  table: 'Foto classificate correttamente dalla rete, per ogni classe',
  outOf: 'su',
  notes: [
    ["L'unico errore", 'La rete ha scambiato una foglia con il black rot (marciume nero) per una con l\'esca. Sono due malattie che lasciano macchie simili.'],
    ['Individuare le macchie è più difficile', 'YOLOv8 raggiunge un mAP@50 di 0,74. È un punteggio da 0 a 1 che misura quanto il modello è preciso e quante macchie riesce a trovare.'],
  ],

  limits: [
    ['Le foto non sono scattate in campo', 'Ogni foto mostra una sola foglia su uno sfondo chiaro, e alcune sono copie specchiate o ruotate di altre. In vigna, con luce e sfondi diversi, i risultati potrebbero essere peggiori: è un aspetto ancora da misurare.'],
    ['I riquadri sono stati creati in automatico', 'Il punteggio di YOLOv8 è calcolato rispetto ai riquadri prodotti dalle mie regole di colore, non rispetto a quelli tracciati da un esperto.'],
    ['Una foto intera non è un ritaglio', 'Il 99,9% si riferisce alle foto intere. Nel sistema completo la rete analizza ritagli molto piccoli, sui quali potrebbe sbagliare più spesso.'],
    ['È un aiuto, non una diagnosi', 'Il sistema segnala le foglie da controllare. La diagnosi e la scelta del trattamento spettano a un agronomo.'],
  ],

  learnedTitle: 'Cosa ho imparato',
  learned1: 'La soluzione più solida non è un unico modello, ma una combinazione di tecniche. Per isolare la foglia bastano regole semplici, mentre le reti neurali servono quando le malattie si assomigliano.',
  learned2: 'I prossimi passi sono raccogliere foto scattate in campo, far segnare le macchie a una persona e addestrare la rete direttamente sui ritagli.',
  next: 'Gestionale agricolo',
}
