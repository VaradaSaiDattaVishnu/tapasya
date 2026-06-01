/**
 * Second Brain Pillar -- Module 7: The Memex Method
 * Barrel file with metadata for all 4 lessons.
 *
 * Vannevar Bush's 1945 vision, assembling your personal knowledge pipeline,
 * creative output as the purpose of a second brain, and reflective review.
 */

import Lesson1_VannevarBush from './Lesson1_VannevarBush'
import Lesson2_YourMemex from './Lesson2_YourMemex'
import Lesson3_CreativeOutput from './Lesson3_CreativeOutput'
import Lesson4_Reflection from './Lesson4_Reflection'

export const memexMethodLessons = [
  {
    id: 'second-brain.memex-method.vannevar-bush',
    slug: 'vannevar-bush',
    title: 'Vannevar Bush and the Memex',
    component: Lesson1_VannevarBush,
    estimatedMinutes: 15,
    modalities: ['visual-explainer', 'interactive-quiz', 'feynman'],
    summary:
      'Bush\'s 1945 essay "As We May Think" and the Memex -- a desk-sized device for storing and linking all knowledge through associative trails.',
  },
  {
    id: 'second-brain.memex-method.your-memex',
    slug: 'your-memex',
    title: 'Your Memex',
    component: Lesson2_YourMemex,
    estimatedMinutes: 15,
    modalities: ['visual-explainer', 'sort-sequence', 'interactive-quiz', 'feynman'],
    summary:
      'Assemble the full knowledge pipeline from previous modules: capture, link, review, create. See how the pieces form a cycle.',
  },
  {
    id: 'second-brain.memex-method.creative-output',
    slug: 'creative-output',
    title: 'Creative output',
    component: Lesson3_CreativeOutput,
    estimatedMinutes: 15,
    modalities: ['visual-explainer', 'prompt', 'interactive-quiz', 'feynman'],
    summary:
      'The purpose of a second brain is not hoarding but creating. Writing, teaching, and building from linked knowledge.',
  },
  {
    id: 'second-brain.memex-method.reflection',
    slug: 'reflection',
    title: 'Reflection',
    component: Lesson4_Reflection,
    estimatedMinutes: 15,
    modalities: ['visual-explainer', 'interactive-quiz', 'journal', 'feynman'],
    summary:
      'Looking back at the full second-brain pillar. Your system does not need to be perfect -- it needs to be used. The weekly review.',
  },
]

export {
  Lesson1_VannevarBush,
  Lesson2_YourMemex,
  Lesson3_CreativeOutput,
  Lesson4_Reflection,
}

export default memexMethodLessons
