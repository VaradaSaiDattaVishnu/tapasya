import { motion } from 'framer-motion'
import {
  FeynmanCheck,
  NervousSystemCheckin,
  BreathingDot,
} from '../../../components/widgets'
import { VisualStepExplainer, InteractiveQuiz } from '../../../components/visuals'

/**
 * Lesson 1 -- The Three Components of Self-Compassion
 * Kristin Neff's framework: self-kindness, common humanity, mindfulness.
 * NervousSystemCheckin opens the lesson (first in module).
 */

const SAGE = '#4F7A5A'
const AMBER = '#B89466'

export default function Lesson1_ThreeComponents({
  onComplete,
  learnTerm,
  addJournalEntry,
  savePromptAnswer,
}) {
  return (
    <article className="px-6 py-12 max-w-3xl mx-auto">
      <header className="mb-8 text-center">
        <h1 className="font-ui text-ink-primary text-3xl font-bold mb-2">
          The Three Components of Self-Compassion
        </h1>
        <p className="font-ui text-ink-secondary text-lg">
          A framework for turning toward yourself with warmth.
        </p>
      </header>

      <div className="bg-surface rounded-gentle border border-line-soft p-4 mb-8 max-w-md mx-auto text-center">
        <p className="font-ui text-sm text-ink-secondary">
          You can stop anytime. The stop button is always available.
        </p>
      </div>

      <section className="my-8">
        <NervousSystemCheckin onComplete={(result) => savePromptAnswer?.('checkin', result)} />
      </section>

      <section className="my-8 max-w-reading mx-auto">
        <p className="font-reading text-ink-secondary leading-relaxed mb-4">
          Kristin Neff spent years studying what happens when people turn toward their own suffering
          with the same warmth they would offer a close friend. What she found was not a single
          skill but three interwoven capacities that, together, form self-compassion. They are
          self-kindness, common humanity, and mindfulness. Each one needs the other two. Without
          all three, the practice tilts into something else -- pity, isolation, or spiritual
          bypassing.
        </p>
        <p className="font-reading text-ink-secondary leading-relaxed">
          For those of us who learned early that our suffering was inconvenient, shameful, or
          invisible, self-compassion can feel deeply unfamiliar. It can even feel dangerous -- as
          though being gentle with yourself means letting your guard down. This lesson is an
          invitation to simply understand the framework. You do not need to feel self-compassionate
          right now. Understanding comes first. The felt experience follows at its own pace.
        </p>
      </section>

      <VisualStepExplainer
        title="The three components"
        steps={[
          {
            visual: (
              <div className="flex flex-col items-center gap-4 py-4">
                <div className="relative w-52 h-52">
                  {/* Three interconnected circles */}
                  <motion.div
                    className="absolute top-0 left-1/2 -translate-x-1/2 w-24 h-24 rounded-full border-2 flex items-center justify-center"
                    style={{ borderColor: SAGE }}
                    animate={{ scale: [1, 1.06, 1] }}
                    transition={{ duration: 4, repeat: Infinity }}
                  >
                    <span className="text-[10px] font-ui text-center px-1" style={{ color: SAGE }}>
                      Self-kindness
                    </span>
                  </motion.div>
                  <motion.div
                    className="absolute bottom-0 left-0 w-24 h-24 rounded-full border-2 flex items-center justify-center"
                    style={{ borderColor: SAGE }}
                    animate={{ scale: [1, 1.06, 1] }}
                    transition={{ duration: 4, repeat: Infinity, delay: 1.3 }}
                  >
                    <span className="text-[10px] font-ui text-center px-1" style={{ color: SAGE }}>
                      Common humanity
                    </span>
                  </motion.div>
                  <motion.div
                    className="absolute bottom-0 right-0 w-24 h-24 rounded-full border-2 flex items-center justify-center"
                    style={{ borderColor: SAGE }}
                    animate={{ scale: [1, 1.06, 1] }}
                    transition={{ duration: 4, repeat: Infinity, delay: 2.6 }}
                  >
                    <span className="text-[10px] font-ui text-center px-1" style={{ color: SAGE }}>
                      Mindfulness
                    </span>
                  </motion.div>
                </div>
                <p className="text-xs font-ui text-ink-tertiary mt-2 text-center max-w-xs">
                  Three capacities, woven together. Each one supports the others.
                </p>
              </div>
            ),
            caption:
              'Self-compassion is not a single feeling. It is three distinct practices that hold each other in place. When one is missing, the whole structure shifts.',
          },
          {
            visual: (
              <div className="flex flex-col items-center gap-3 py-4">
                <div className="space-y-3 max-w-sm">
                  {[
                    {
                      component: 'Self-kindness',
                      desc: 'Treating yourself with warmth, not harshness',
                      opposite: 'vs. Self-judgment',
                    },
                    {
                      component: 'Common humanity',
                      desc: 'Remembering that suffering is shared, not isolating',
                      opposite: 'vs. Isolation',
                    },
                    {
                      component: 'Mindfulness',
                      desc: 'Holding pain in balanced awareness',
                      opposite: 'vs. Over-identification',
                    },
                  ].map((item, i) => (
                    <motion.div
                      key={i}
                      className="flex items-start gap-3 bg-surface rounded-calm px-4 py-3 border border-line-soft"
                      initial={{ opacity: 0, x: -8 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: i * 0.15 }}
                    >
                      <div className="w-2 h-2 rounded-full flex-shrink-0 mt-1.5" style={{ backgroundColor: SAGE }} />
                      <div>
                        <p className="text-xs font-ui font-medium text-ink-primary">{item.component}</p>
                        <p className="text-[10px] text-ink-secondary mt-0.5">{item.desc}</p>
                        <p className="text-[10px] mt-0.5" style={{ color: AMBER }}>{item.opposite}</p>
                      </div>
                    </motion.div>
                  ))}
                </div>
              </div>
            ),
            caption:
              'Each component has a shadow: self-judgment, isolation, and over-identification. These are not failures -- they are the habitual patterns that self-compassion gently replaces.',
          },
          {
            visual: (
              <div className="flex flex-col items-center gap-4 py-4">
                <div className="grid grid-cols-2 gap-3 max-w-sm">
                  <div className="bg-surface rounded-calm p-3 border border-line-soft text-center">
                    <p className="text-[10px] font-ui font-medium" style={{ color: AMBER }}>Without common humanity</p>
                    <p className="text-[9px] text-ink-tertiary mt-1">Self-kindness becomes self-pity</p>
                  </div>
                  <div className="bg-surface rounded-calm p-3 border border-line-soft text-center">
                    <p className="text-[10px] font-ui font-medium" style={{ color: AMBER }}>Without mindfulness</p>
                    <p className="text-[9px] text-ink-tertiary mt-1">Kindness becomes avoidance</p>
                  </div>
                  <div className="bg-surface rounded-calm p-3 border border-line-soft text-center">
                    <p className="text-[10px] font-ui font-medium" style={{ color: AMBER }}>Without self-kindness</p>
                    <p className="text-[9px] text-ink-tertiary mt-1">Mindfulness becomes cold observation</p>
                  </div>
                  <div className="bg-surface rounded-calm p-3 border-2 text-center" style={{ borderColor: SAGE }}>
                    <p className="text-[10px] font-ui font-medium" style={{ color: SAGE }}>All three together</p>
                    <p className="text-[9px] text-ink-tertiary mt-1">Self-compassion</p>
                  </div>
                </div>
              </div>
            ),
            caption:
              'The three components need each other. Kindness without mindfulness can slide into denial. Mindfulness without kindness can become harsh self-examination. All three together create a stable, warm awareness.',
          },
        ]}
      />

      <section className="my-8 max-w-reading mx-auto">
        <p className="font-reading text-ink-secondary leading-relaxed mb-4">
          Neff's research consistently shows that self-compassion is not self-indulgence. People
          who practice self-compassion do not become passive or complacent. They become more
          resilient. They are more willing to face difficult truths about themselves because they
          know they will not be destroyed by what they find. Self-compassion creates the safety
          needed for honest self-examination.
        </p>
        <p className="font-reading text-ink-secondary leading-relaxed">
          For survivors of trauma, this distinction matters enormously. Many of us learned that
          kindness toward ourselves was dangerous -- that if we let up on the inner critic for even
          a moment, we would fall apart or become "too much." Self-compassion is not the absence of
          accountability. It is the presence of warmth alongside honest seeing.
        </p>
      </section>

      <InteractiveQuiz
        questions={[
          {
            prompt: 'The three components of self-compassion are:',
            options: [
              { id: 'correct', label: 'Self-kindness, common humanity, and mindfulness', correct: true },
              { id: 'wrong1', label: 'Self-esteem, positivity, and relaxation', correct: false },
              { id: 'wrong2', label: 'Self-care, gratitude, and meditation', correct: false },
            ],
          },
          {
            prompt: 'Without common humanity, self-kindness can become:',
            options: [
              { id: 'correct', label: 'Self-pity -- feeling sorry for yourself in isolation', correct: true },
              { id: 'wrong1', label: 'Self-esteem -- feeling better than others', correct: false },
              { id: 'wrong2', label: 'Self-care -- taking a bath', correct: false },
            ],
          },
          {
            prompt: 'Self-compassion research shows that self-compassionate people tend to be:',
            options: [
              { id: 'wrong1', label: 'More passive and less motivated', correct: false },
              { id: 'correct', label: 'More resilient and willing to face difficult truths', correct: true },
              { id: 'wrong2', label: 'Less aware of their shortcomings', correct: false },
            ],
          },
        ]}
      />

      <FeynmanCheck
        id="self-compassion-three-components-feynman"
        prompt="Explain self-compassion to a friend who has never heard the term. Help them understand why it requires all three components and why it is different from self-pity or self-indulgence."
        rubric={[
          'You named all three components: self-kindness, common humanity, mindfulness.',
          'You explained why each one needs the others.',
          'You distinguished self-compassion from self-pity or self-indulgence.',
          'Your tone was warm and accessible.',
        ]}
      />

      <div className="flex justify-center my-8">
        <BreathingDot size={48} />
      </div>

      <footer className="mt-16 pt-8 border-t border-line-soft">
        <div className="flex items-center justify-between">
          <div>
            <p className="text-sm text-ink-tertiary font-ui">Lesson 1 of 5 &middot; Self-Compassion</p>
            <p className="text-sm text-ink-secondary font-ui mt-1">Next: Self-kindness</p>
          </div>
          <button onClick={onComplete} className="btn btn-primary">Continue</button>
        </div>
      </footer>
    </article>
  )
}
