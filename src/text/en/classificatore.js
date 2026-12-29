import titolo from '../../art/en/titolo-vite.svg?raw'
import leFoglie from '../../art/en/le-foglie.svg?raw'
import dueStrade from '../../art/en/due-strade.svg?raw'
import leMacchie from '../../art/en/le-macchie.svg?raw'
import risultati from '../../art/en/risultati.svg?raw'
import iLimiti from '../../art/en/i-limiti.svg?raw'

export const t = {
  lang: 'en',
  art: { titolo, leFoglie, dueStrade, leMacchie, risultati, iLimiti },
  label3d: 'Spotted grapevine leaf and bunch of grapes in 3D, with a viewfinder reading them. Turn it by dragging or with the arrow keys',
  title: 'Grapevine disease classifier',
  lead: 'Starting from a photo, the system locates the spots on a leaf and identifies the disease. Its purpose is to flag suspicious leaves early, so that an agronomist can check them.',
  code: 'View the code on GitHub',
  photos: 'I worked with 9,027 photos divided into four classes: three diseases and healthy leaves.',
  leaves: [
    ['Black rot', 'Grapevine leaf with round brown spots'],
    ['Esca', 'Grapevine leaf with long reddish patches'],
    ['Leaf blight', 'Yellowed grapevine leaf with dry edges and dark spots'],
    ['Healthy leaf', 'Green grapevine leaf with no spots'],
  ],
  source: ['The photos come from the', 'published on Kaggle.'],

  labelStory: 'The same leaf in 3D: it turns as you scroll and shows the photo, the measured features, the network filters and the spots found',
  steps: [
    ['It all starts with a photo', 'I tackled the same problem in two different ways, to understand what deep learning really adds.'],
    ['Classical machine learning', 'In this approach, I choose which features to measure: shape, texture and color. An SVM model then learns to tell the diseases apart based on those values.', ['Shape, texture and color are measured', 'The model separates the classes']],
    ['Convolutional neural network', 'Here, the network itself learns which details matter. I started from EfficientNet-B0, pretrained on ImageNet, and fine-tuned it on grapevine leaves.', ['Filters look for shapes and spots', 'The network picks the class']],
    ['The complete system', 'The models work in two stages: YOLOv8 detects the spots and crops them, then EfficientNet analyzes each crop and identifies the disease.'],
  ],

  spots1: 'The spots were not labeled in the original photos, so I wrote color-based rules that isolate the leaf from the background and look for dark brown areas.',
  spots2: 'The resulting bounding boxes became the examples I used to train YOLOv8.',
  before: { text: 'The leaf, isolated from the background', alt: 'Leaf isolated from the background, with brown spots' },
  after: { text: 'The spots found by the rules', alt: 'The same leaf with nine yellow boxes around the spots found' },

  numbers: [
    ['99.9%', 'Neural network', 'The network misclassified just one of 1,805 test photos.'],
    ['About 90%', 'Classical machine learning', 'Approximate accuracy of the SVM model on the same four classes.'],
  ],
  table: 'Photos correctly classified by the network, by class',
  outOf: 'of',
  notes: [
    ['The only mistake', 'The network mistook a leaf with black rot for one with esca. The two diseases leave similar spots.'],
    ['Detecting the spots is harder', 'YOLOv8 reaches an mAP@50 of 0.74. This score, from 0 to 1, reflects both how precise the model is and how many spots it manages to find.'],
  ],

  limits: [
    ['The photos were not taken in the field', 'Each photo shows a single leaf on a light background, and some are mirrored or rotated copies of others. In a vineyard, with different lighting and backgrounds, results could be worse. This still needs to be measured.'],
    ['The bounding boxes were generated automatically', "YOLOv8's score is measured against the boxes produced by my color rules, not against boxes drawn by an expert."],
    ['A full photo is not a crop', 'The 99.9% figure refers to full photos. In the complete system, the network analyzes very small crops, where it could make more mistakes.'],
    ['It is an aid, not a diagnosis', 'The system flags the leaves that need checking. The diagnosis and the choice of treatment are up to an agronomist.'],
  ],

  learnedTitle: 'What I learned',
  learned1: 'The most reliable solution is not a single model but a combination of techniques. Simple rules are enough to isolate the leaf, while neural networks are needed when diseases look alike.',
  learned2: 'The next steps are to collect photos taken in the field, have a person label the spots and train the network directly on the crops.',
  next: 'Farm management app',
}
