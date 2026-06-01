import Lesson1_BuildingYourLog from './Lesson1_BuildingYourLog'
import Lesson2_WeeklyReview from './Lesson2_WeeklyReview'

export const fieldLogIntegrationLessons = [
  {
    id: 'observation.field-log-integration.building-your-log',
    slug: 'building-your-log',
    title: 'Building Your Log',
    component: Lesson1_BuildingYourLog,
    estimatedMinutes: 18,
    modalities: ['visual-explainer', 'observation-scene', 'prompt', 'feynman', 'journal'],
    summary: 'Create a personal field log that integrates all observation skills into one daily practice.',
  },
  {
    id: 'observation.field-log-integration.weekly-review',
    slug: 'weekly-review',
    title: 'Weekly Review',
    component: Lesson2_WeeklyReview,
    estimatedMinutes: 15,
    modalities: ['visual-explainer', 'prompt', 'feynman', 'journal'],
    summary: 'Review your field log weekly, spotting patterns, refining techniques, and deepening your observational practice.',
  },
]

export default fieldLogIntegrationLessons
