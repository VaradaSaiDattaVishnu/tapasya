/**
 * Reading People Pillar -- Module: Reading Rooms (Group Dynamics)
 * Observing and understanding group dynamics: roles, power,
 * silence, space, and field practice.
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

import Lesson1_GroupRoles from './Lesson1_GroupRoles'
import Lesson2_PowerDynamics from './Lesson2_PowerDynamics'
import Lesson3_SilenceAndSpace from './Lesson3_SilenceAndSpace'
import Lesson4_FieldPractice from './Lesson4_FieldPractice'

export const readingRoomsLessons = [
  {
    id: 'reading-people.reading-rooms.group-roles',
    slug: 'group-roles',
    title: 'Group roles',
    component: Lesson1_GroupRoles,
    estimatedMinutes: 18,
    modalities: ['visual-explainer', 'drag-match', 'interactive-quiz', 'feynman'],
    summary:
      'Benne & Sheats group roles: task, maintenance, and self-oriented. Who leads, who mediates, who disrupts -- and why roles are not people.',
  },
  {
    id: 'reading-people.reading-rooms.power-dynamics',
    slug: 'power-dynamics',
    title: 'Power dynamics',
    component: Lesson2_PowerDynamics,
    estimatedMinutes: 18,
    modalities: ['visual-explainer', 'branch-scenario', 'feynman'],
    summary:
      'Formal vs informal power. French and Raven\'s five bases. How to read who has influence, not just authority.',
  },
  {
    id: 'reading-people.reading-rooms.silence-and-space',
    slug: 'silence-and-space',
    title: 'Silence and space',
    component: Lesson3_SilenceAndSpace,
    estimatedMinutes: 15,
    modalities: ['visual-explainer', 'prompt', 'feynman'],
    summary:
      'What silence means in groups: comfort, discomfort, resistance, processing. Proxemics and physical arrangement.',
  },
  {
    id: 'reading-people.reading-rooms.field-practice',
    slug: 'field-practice',
    title: 'Field practice',
    component: Lesson4_FieldPractice,
    estimatedMinutes: 20,
    modalities: ['visual-explainer', 'observation-scene', 'prompt', 'journal', 'feynman'],
    summary:
      'Take it to the real world: observe a meeting, gathering, or public space using group-dynamics frameworks.',
  },
]

export {
  Lesson1_GroupRoles,
  Lesson2_PowerDynamics,
  Lesson3_SilenceAndSpace,
  Lesson4_FieldPractice,
}

export default readingRoomsLessons
