import titolo from '../../art/en/titolo-vite.svg?raw'
import leFoglie from '../../art/en/le-foglie.svg?raw'
import dueStrade from '../../art/en/due-strade.svg?raw'
import leMacchie from '../../art/en/le-macchie.svg?raw'
import risultati from '../../art/en/risultati.svg?raw'
import iLimiti from '../../art/en/i-limiti.svg?raw'

export const t = {
  lang: 'en',
  art: { titolo, leFoglie, dueStrade, leMacchie, risultati, iLimiti },
  label3d: 'Spotted vine leaf and bunch of grapes in 3D, with a viewfinder reading them. Turn it by dragging or with the arrow keys',
  title: 'Vine disease classifier',
  lead: 'From a photo, it finds the spots on the leaf and names the disease. It is meant to flag suspicious leaves early, before an agronomist checks them.',
  code: 'See the code on GitHub',
  photos: 'I worked on 9,027 photos in four groups: three diseases and healthy leaves.',
  leaves: [
    ['Black rot', 'Vine leaf with round brown spots'],
    ['Esca', 'Vine leaf with long reddish patches'],
    ['Leaf blight', 'Yellowed vine leaf with dry edges and dark spots'],
    ['Healthy leaf', 'Green vine leaf with no spots'],
  ],
  source: ['Photos from the', 'on Kaggle.'],

  labelStory: 'The same leaf in 3D: it turns as you scroll and shows the photo, the measured features, the network filters and the spots found',
  steps: [
    ['It starts with a photo', 'I solved the same problem in two ways, to see how much better deep learning really does.'],
    ['Classic machine learning', 'I decide what to measure: shape, texture and color. Then an SVM model learns to tell the diseases apart.', ['Shape, texture and color', 'The model draws the boundary']],
    ['Convolutional neural network', 'EfficientNet-B0 starts from what it learned on ImageNet. I retrain it on vine leaves.', ['Filters look for shapes and spots', 'The network picks the class']],
    ['First find, then recognize', 'In the full system, YOLOv8 looks for the spots and crops each one. EfficientNet looks at the crop and names the disease.'],
  ],

  spots1: 'Nobody had marked the spots on the photos. I wrote color rules that isolate the leaf and look for dark brown areas.',
  spots2: 'The boxes I got this way became the examples used to train YOLOv8.',
  before: { text: 'The isolated leaf', alt: 'Leaf isolated from the background, with brown spots' },
  after: { text: 'The boxes found by the rules', alt: 'The same leaf with nine yellow boxes around the spots found' },

  numbers: [
    ['99.9%', 'Neural network', 'Just one mistake on 1,805 test photos.'],
    ['About 90%', 'Classic machine learning', 'Indicative value for the comparison model, on the same four classes.'],
  ],
  table: 'Photos recognized by the network, class by class',
  outOf: 'of',
  notes: [
    ['The only mistake', 'A leaf with black rot mistaken for esca, two diseases that leave similar spots.'],
    ['Finding the spots is harder', 'YOLOv8 reaches 0.74 mAP@50, a score from 0 to 1 that accounts for both the spots found and the wrong ones.'],
  ],

  limits: [
    ['Tidy photos, not field photos', 'The leaves are single, on a light background, and some photos are mirrored or rotated copies. In the vineyard, with different light and backgrounds, the result may drop: that still has to be measured.'],
    ['Boxes made automatically', "YOLOv8's score is calculated against the boxes from my color rules, not those of an expert."],
    ['Whole photos and crops', 'The 99.9% applies to the whole photo. In the full system the network sees small crops, and it may get confused more often there.'],
    ['A help, not a diagnosis', 'It flags the leaves worth checking. How to treat them remains the decision of an agronomist.'],
  ],

  learnedTitle: 'What I learned',
  learned1: 'The most solid system is not a single model. Classic rules are enough to isolate the leaf; networks are needed where the diseases look alike.',
  learned2: 'Next steps: photos taken in the field, spots marked by a person and a network trained on the crops.',
  next: 'Farm management app',
}
