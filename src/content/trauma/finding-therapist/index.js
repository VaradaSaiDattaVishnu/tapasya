/**
 * Trauma Pillar -- Module 6: Finding a Therapist
 * When professional support makes the difference. Modalities, flags, fit.
 */

import Lesson1_WhyTherapy from './Lesson1_WhyTherapy'
import Lesson2_Modalities from './Lesson2_Modalities'
import Lesson3_RedAndGreenFlags from './Lesson3_RedAndGreenFlags'
import Lesson4_FirstSession from './Lesson4_FirstSession'
import Lesson5_OngoingFit from './Lesson5_OngoingFit'

export const findingTherapistLessons = [
  {
    id: 'trauma.finding-therapist.why-therapy',
    slug: 'why-therapy',
    title: 'Why therapy?',
    component: Lesson1_WhyTherapy,
    estimatedMinutes: 18,
    modalities: ['nervous-system-checkin', 'visual-explainer', 'visual-quiz', 'feynman'],
    summary:
      'Self-help has limits. When professional support makes the difference. This is not failure -- it is wisdom.',
  },
  {
    id: 'trauma.finding-therapist.modalities',
    slug: 'modalities',
    title: 'Therapy modalities',
    component: Lesson2_Modalities,
    estimatedMinutes: 16,
    modalities: ['visual-explainer', 'drag-match', 'feynman'],
    summary:
      'EMDR, Somatic Experiencing, IFS, CPT, DBT. Top-down and bottom-up approaches to trauma.',
  },
  {
    id: 'trauma.finding-therapist.red-and-green-flags',
    slug: 'red-and-green-flags',
    title: 'Green flags and amber flags',
    component: Lesson3_RedAndGreenFlags,
    estimatedMinutes: 17,
    modalities: ['visual-explainer', 'drag-match', 'branch-scenario', 'feynman'],
    summary:
      'What to look for and what to gently watch out for in a therapist. Trust your body.',
  },
  {
    id: 'trauma.finding-therapist.first-session',
    slug: 'first-session',
    title: 'The first session',
    component: Lesson4_FirstSession,
    estimatedMinutes: 16,
    modalities: ['visual-explainer', 'prompt', 'feynman', 'journal'],
    summary:
      'What to expect, questions to ask, and remembering that you are interviewing them too.',
  },
  {
    id: 'trauma.finding-therapist.ongoing-fit',
    slug: 'ongoing-fit',
    title: 'Ongoing fit',
    component: Lesson5_OngoingFit,
    estimatedMinutes: 17,
    modalities: ['visual-explainer', 'branch-scenario', 'feynman', 'journal'],
    summary:
      'Evaluating fit over time. Rupture and repair. It is okay to try more than one therapist.',
  },
]

export {
  Lesson1_WhyTherapy,
  Lesson2_Modalities,
  Lesson3_RedAndGreenFlags,
  Lesson4_FirstSession,
  Lesson5_OngoingFit,
}

export default findingTherapistLessons
