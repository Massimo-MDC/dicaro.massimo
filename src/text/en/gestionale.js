import titolo from '../../art/en/titolo-terra.svg?raw'
import cosaContiene from '../../art/en/cosa-contiene.svg?raw'
import schermate from '../../art/en/schermate.svg?raw'
import comeFunziona from '../../art/en/come-funziona.svg?raw'

export const t = {
  lang: 'en',
  art: { titolo, cosaContiene, schermate, comeFunziona },
  label3d: '3D tractor driven by Massimo. Turn it by dragging or with the arrow keys',
  title: 'Farm management app',
  lead: 'A mobile app that keeps all the work of a farm in one place. It comes from my own farm, among vineyards and olive groves.',
  state: 'In development',

  labelStory: 'The tractor in 3D: it turns as you scroll and shows what the app brings together',
  steps: [
    ['Workers', 'The people who work on the farm, in the same app as everything else.'],
    ['Machinery', "The farm's vehicles, tractor included."],
    ['Costs and subsidies', 'What you spend on one side, the subsidies on the other.'],
    ['Local suppliers', 'A directory of suppliers in the area.'],
    ['Crop diseases', "Recognizing them is one of the app's features."],
  ],

  screens: ['Home screen', 'Costs screen', 'Recognizing a leaf'],
  screenWait: 'Coming with the beta release',
  howWait: 'Coming when the beta is complete',
  next: 'Vine classifier',
}
