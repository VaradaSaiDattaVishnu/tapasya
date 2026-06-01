/**
 * Reading People Pillar -- Module: Conversation Simulator
 * Practicing conversation-reading skills: layers of communication,
 * debriefing, pattern recognition, and ethical integration.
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

import Lesson1_ActiveScenario from './Lesson1_ActiveScenario'
import Lesson2_DebriefAndReview from './Lesson2_DebriefAndReview'
import Lesson3_PatternRecognition from './Lesson3_PatternRecognition'
import Lesson4_Integration from './Lesson4_Integration'

export const conversationSimulatorLessons = [
  {
    id: 'reading-people.conversation-simulator.active-scenario',
    slug: 'active-scenario',
    title: 'Reading between the lines',
    component: Lesson1_ActiveScenario,
    estimatedMinutes: 18,
    modalities: ['visual-explainer', 'branch-scenario', 'interactive-quiz', 'feynman'],
    summary:
      'Practice reading cues in real-time scenarios: tone shifts, word choice, hesitation, and the layers beneath words.',
  },
  {
    id: 'reading-people.conversation-simulator.debrief-and-review',
    slug: 'debrief-and-review',
    title: 'Debrief and review',
    component: Lesson2_DebriefAndReview,
    estimatedMinutes: 15,
    modalities: ['visual-explainer', 'prompt', 'feynman'],
    summary:
      'How to reflect on a conversation after it happens. The five-minute debrief and the line between debriefing and rumination.',
  },
  {
    id: 'reading-people.conversation-simulator.pattern-recognition',
    slug: 'pattern-recognition',
    title: 'Pattern recognition',
    component: Lesson3_PatternRecognition,
    estimatedMinutes: 18,
    modalities: ['visual-explainer', 'branch-scenario', 'drag-match', 'feynman'],
    summary:
      'Recurring patterns in how people communicate: attachment styles, approach-avoid dynamics, and recognizing tendencies without labeling people.',
  },
  {
    id: 'reading-people.conversation-simulator.integration',
    slug: 'integration',
    title: 'Integration',
    component: Lesson4_Integration,
    estimatedMinutes: 20,
    modalities: ['visual-explainer', 'branch-scenario', 'journal', 'feynman'],
    summary:
      'Bringing all conversation-reading skills together with a full ethics check: awareness without care is surveillance.',
  },
]

export {
  Lesson1_ActiveScenario,
  Lesson2_DebriefAndReview,
  Lesson3_PatternRecognition,
  Lesson4_Integration,
}

export default conversationSimulatorLessons
