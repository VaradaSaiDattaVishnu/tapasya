/**
 * Trauma Pillar -- Module: Self-Compassion (Kristin Neff MSC)
 * Three components of self-compassion. The self-compassion break practice.
 */

import Lesson1_ThreeComponents from './Lesson1_ThreeComponents'
import Lesson2_SelfKindness from './Lesson2_SelfKindness'
import Lesson3_CommonHumanity from './Lesson3_CommonHumanity'
import Lesson4_Mindfulness from './Lesson4_Mindfulness'
import Lesson5_SelfCompassionBreak from './Lesson5_SelfCompassionBreak'

export const selfCompassionLessons = [
  {
    id: 'trauma.self-compassion.three-components',
    slug: 'three-components',
    title: 'The three components',
    component: Lesson1_ThreeComponents,
    estimatedMinutes: 18,
    modalities: ['nervous-system-checkin', 'visual-explainer', 'visual-quiz', 'feynman'],
    summary:
      'Kristin Neff\'s framework: self-kindness, common humanity, and mindfulness as three interwoven capacities.',
  },
  {
    id: 'trauma.self-compassion.self-kindness',
    slug: 'self-kindness',
    title: 'Self-kindness',
    component: Lesson2_SelfKindness,
    estimatedMinutes: 17,
    modalities: ['nervous-system-checkin', 'visual-explainer', 'branch-scenario', 'feynman', 'journal'],
    summary:
      'The inner critic vs the compassionate voice. Treating yourself as you would a close friend.',
  },
  {
    id: 'trauma.self-compassion.common-humanity',
    slug: 'common-humanity',
    title: 'Common humanity',
    component: Lesson3_CommonHumanity,
    estimatedMinutes: 16,
    modalities: ['nervous-system-checkin', 'visual-explainer', 'drag-match', 'feynman'],
    summary:
      'Suffering is shared, not isolating. Dissolving the "only me" trap.',
  },
  {
    id: 'trauma.self-compassion.mindfulness',
    slug: 'mindfulness',
    title: 'Mindfulness',
    component: Lesson4_Mindfulness,
    estimatedMinutes: 17,
    modalities: ['nervous-system-checkin', 'visual-explainer', 'prompt', 'feynman'],
    summary:
      'Neither suppressing nor over-identifying with pain. Balanced awareness: "This is a moment of suffering."',
  },
  {
    id: 'trauma.self-compassion.self-compassion-break',
    slug: 'self-compassion-break',
    title: 'The self-compassion break',
    component: Lesson5_SelfCompassionBreak,
    estimatedMinutes: 20,
    modalities: ['nervous-system-checkin', 'visual-explainer', 'breathing', 'feynman', 'journal'],
    summary:
      'Neff\'s guided three-phrase practice combining mindfulness, common humanity, and self-kindness.',
  },
]

export {
  Lesson1_ThreeComponents,
  Lesson2_SelfKindness,
  Lesson3_CommonHumanity,
  Lesson4_Mindfulness,
  Lesson5_SelfCompassionBreak,
}

export default selfCompassionLessons
