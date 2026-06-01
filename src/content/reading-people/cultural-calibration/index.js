/**
 * Reading People Pillar -- Module: Cultural Calibration
 * Recognizing that all people-reading skills are culture-dependent.
 * Display rules, high/low context, projection, and cultural humility.
 *
 * Each entry provides:
 *   id               -- stable identifier used in routing, storage, and spaced-rep
 *   slug             -- URL-friendly path segment
 *   title            -- human-readable lesson title
 *   component        -- React component
 *   estimatedMinutes -- approximate interaction time
 *   modalities       -- types of engagement the lesson includes
 *   summary          -- one-sentence description for module overview cards
 */

import Lesson1_CulturalContext from './Lesson1_CulturalContext'
import Lesson2_HighLowContext from './Lesson2_HighLowContext'
import Lesson3_AvoidingProjection from './Lesson3_AvoidingProjection'
import Lesson4_Reflection from './Lesson4_Reflection'

export const culturalCalibrationLessons = [
  {
    id: 'reading-people.cultural-calibration.cultural-context',
    slug: 'cultural-context',
    title: 'Cultural context',
    component: Lesson1_CulturalContext,
    estimatedMinutes: 18,
    modalities: ['visual-explainer', 'interactive-quiz', 'feynman'],
    summary:
      'Everything learned so far is culture-dependent. Display rules, cultural scripts, and why "normal" varies.',
  },
  {
    id: 'reading-people.cultural-calibration.high-low-context',
    slug: 'high-low-context',
    title: 'High-context vs low-context',
    component: Lesson2_HighLowContext,
    estimatedMinutes: 18,
    modalities: ['visual-explainer', 'drag-match', 'feynman'],
    summary:
      'Edward Hall\'s framework: explicit vs implicit meaning. How directness varies and why neither style is superior.',
  },
  {
    id: 'reading-people.cultural-calibration.avoiding-projection',
    slug: 'avoiding-projection',
    title: 'Avoiding projection',
    component: Lesson3_AvoidingProjection,
    estimatedMinutes: 20,
    modalities: ['visual-explainer', 'branch-scenario', 'feynman', 'journal'],
    summary:
      'The danger of projecting your own cultural norms onto others. "They seem cold" might mean "they follow different display rules."',
  },
  {
    id: 'reading-people.cultural-calibration.reflection',
    slug: 'reflection',
    title: 'Reflection',
    component: Lesson4_Reflection,
    estimatedMinutes: 20,
    modalities: ['visual-explainer', 'prompt', 'journal', 'feynman'],
    summary:
      'Integrating cultural awareness into all people-reading skills. Cultural humility as a lifelong practice.',
  },
]

export {
  Lesson1_CulturalContext,
  Lesson2_HighLowContext,
  Lesson3_AvoidingProjection,
  Lesson4_Reflection,
}

export default culturalCalibrationLessons
