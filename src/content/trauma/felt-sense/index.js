/**
 * Trauma Pillar -- Module: Felt Sense and Focusing (Eugene Gendlin)
 * The body knows before the mind. Clearing, handle, asking, receiving.
 */

import Lesson1_WhatIsFeltSense from './Lesson1_WhatIsFeltSense'
import Lesson2_ClearingASpace from './Lesson2_ClearingASpace'
import Lesson3_HandleAndResonance from './Lesson3_HandleAndResonance'
import Lesson4_Asking from './Lesson4_Asking'
import Lesson5_Receiving from './Lesson5_Receiving'

export const feltSenseLessons = [
  {
    id: 'trauma.felt-sense.what-is-felt-sense',
    slug: 'what-is-felt-sense',
    title: 'What is felt sense?',
    component: Lesson1_WhatIsFeltSense,
    estimatedMinutes: 18,
    modalities: ['nervous-system-checkin', 'visual-explainer', 'visual-quiz', 'feynman'],
    summary:
      'Gendlin\'s discovery: the body knows before the mind. Felt sense as vague, holistic bodily awareness.',
  },
  {
    id: 'trauma.felt-sense.clearing-a-space',
    slug: 'clearing-a-space',
    title: 'Clearing a space',
    component: Lesson2_ClearingASpace,
    estimatedMinutes: 17,
    modalities: ['nervous-system-checkin', 'visual-explainer', 'breathing', 'prompt', 'feynman'],
    summary:
      'Setting aside issues one at a time. Not solving, not ignoring -- just placing beside you.',
  },
  {
    id: 'trauma.felt-sense.handle-and-resonance',
    slug: 'handle-and-resonance',
    title: 'Handle and resonance',
    component: Lesson3_HandleAndResonance,
    estimatedMinutes: 17,
    modalities: ['nervous-system-checkin', 'visual-explainer', 'visual-quiz', 'feynman'],
    summary:
      'Finding a word, phrase, or image that captures the felt sense. Checking for resonance.',
  },
  {
    id: 'trauma.felt-sense.asking',
    slug: 'asking',
    title: 'Asking',
    component: Lesson4_Asking,
    estimatedMinutes: 18,
    modalities: ['nervous-system-checkin', 'visual-explainer', 'branch-scenario', 'feynman', 'journal'],
    summary:
      'Asking the felt sense gently: "What is this about?" Not analyzing -- receiving what comes.',
  },
  {
    id: 'trauma.felt-sense.receiving',
    slug: 'receiving',
    title: 'Receiving',
    component: Lesson5_Receiving,
    estimatedMinutes: 20,
    modalities: ['nervous-system-checkin', 'visual-explainer', 'breathing', 'feynman', 'journal'],
    summary:
      'Welcoming whatever comes without judgment. The felt shift. Protecting the process.',
  },
]

export {
  Lesson1_WhatIsFeltSense,
  Lesson2_ClearingASpace,
  Lesson3_HandleAndResonance,
  Lesson4_Asking,
  Lesson5_Receiving,
}

export default feltSenseLessons
