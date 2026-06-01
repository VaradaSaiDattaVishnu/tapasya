/**
 * Trauma Pillar -- Module 7: Pacing and Integration
 * The final module. Why healing cannot be rushed. Titration, pendulation, your pace.
 */

import Lesson1_WhySlow from './Lesson1_WhySlow'
import Lesson2_Titration from './Lesson2_Titration'
import Lesson3_Pendulation from './Lesson3_Pendulation'
import Lesson4_YourPace from './Lesson4_YourPace'
import Lesson5_Reflection from './Lesson5_Reflection'

export const pacingIntegrationLessons = [
  {
    id: 'trauma.pacing-integration.why-slow',
    slug: 'why-slow',
    title: 'Why slow?',
    component: Lesson1_WhySlow,
    estimatedMinutes: 18,
    modalities: ['nervous-system-checkin', 'visual-explainer', 'visual-quiz', 'feynman'],
    summary:
      'Why healing cannot be rushed. The nervous system sets the pace. Fast progress is a warning sign.',
  },
  {
    id: 'trauma.pacing-integration.titration',
    slug: 'titration',
    title: 'Titration',
    component: Lesson2_Titration,
    estimatedMinutes: 16,
    modalities: ['visual-explainer', 'breathing-dot', 'feynman'],
    summary:
      'Small doses of difficult material, interspersed with resourcing. The "just enough" principle.',
  },
  {
    id: 'trauma.pacing-integration.pendulation',
    slug: 'pendulation',
    title: 'Pendulation',
    component: Lesson3_Pendulation,
    estimatedMinutes: 16,
    modalities: ['visual-explainer', 'prompt', 'feynman'],
    summary:
      'The body\'s natural rhythm of contraction and expansion. Health is movement, not stillness.',
  },
  {
    id: 'trauma.pacing-integration.your-pace',
    slug: 'your-pace',
    title: 'Your pace is the right pace',
    component: Lesson4_YourPace,
    estimatedMinutes: 17,
    modalities: ['visual-explainer', 'drag-match', 'branch-scenario', 'feynman'],
    summary:
      'No timeline. Signs of integration vs signs of overload. Choosing to pause is choosing to heal.',
  },
  {
    id: 'trauma.pacing-integration.reflection',
    slug: 'reflection',
    title: 'Reflection',
    component: Lesson5_Reflection,
    estimatedMinutes: 18,
    modalities: ['visual-explainer', 'breathing-dot', 'journal', 'feynman'],
    summary:
      'Looking back at the entire trauma pillar. There is no "done" -- only continuing.',
  },
]

export {
  Lesson1_WhySlow,
  Lesson2_Titration,
  Lesson3_Pendulation,
  Lesson4_YourPace,
  Lesson5_Reflection,
}

export default pacingIntegrationLessons
