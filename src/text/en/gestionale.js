import titolo from '../../art/en/titolo-terra.svg?raw'
import cosaContiene from '../../art/en/cosa-contiene.svg?raw'
import schermate from '../../art/en/schermate.svg?raw'
import comeFunziona from '../../art/en/come-funziona.svg?raw'

export const t = {
  lang: 'en',
  art: { titolo, cosaContiene, schermate, comeFunziona },
  label3d: '3D tractor driven by Massimo. Turn it by dragging or with the arrow keys',
  title: 'Farm management app',
  lead: 'A mobile app that brings together everything you need to run a farm. The idea comes from my own experience with vineyards and olive groves.',
  state: 'In development',

  labelStory: 'The tractor in 3D: it turns as you scroll and shows the features of the app',
  steps: [
    ['Workers', 'Manage the people who work on the farm.'],
    ['Machinery', "See a list of the farm's vehicles, tractor included."],
    ['Costs and subsidies', 'Keep the costs and subsidies of the farm together.'],
    ['Local suppliers', 'Find the contact details of suppliers in your area.'],
    ['Crop diseases', 'The app helps you identify crop diseases.'],
  ],

  screens: ['Home screen', 'Costs screen', 'Leaf recognition'],
  screenWait: 'Available with the beta release',
  howWait: 'Available once the beta is complete',
  next: 'Grapevine disease classifier',
}
