import { motion } from 'framer-motion'
import {
  FeynmanCheck,
  NervousSystemCheckin,
  BreathingDot,
} from '../../../components/widgets'
import { VisualStepExplainer, InteractiveQuiz } from '../../../components/visuals'

/**
 * Lesson 1 -- Why Slow?
 * Why healing cannot be rushed. The nervous system sets the pace.
 * Fast progress = WARNING SIGN. NervousSystemCheckin (first lesson of module).
 */

const SAGE = '#4F7A5A'
const AMBER = '#B89466'

export default function Lesson1_WhySlow({
  onComplete,
  learnTerm,
  addJournalEntry,
  savePromptAnswer,
}) {
  return (
    <article className="px-6 py-12 max-w-3xl mx-auto">
      <header className="mb-8 text-center">
        <h1 className="font-ui text-ink-primary text-3xl font-bold mb-2">
          Why Slow?
        </h1>
        <p className="font-ui text-ink-secondary text-lg">
          The nervous system sets the pace. Not the calendar.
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
          In a culture that celebrates speed, efficiency, and rapid transformation, the idea
          that healing must be slow can feel frustrating, even offensive. We want to fix this.
          We want to be better by next month. We want to master our triggers the way we might
          master a new skill -- through effort and determination. But the nervous system does
          not respond to ambition. It responds to safety. And safety is built slowly, layer by
          layer, in the body's own time.
        </p>
        <p className="font-reading text-ink-secondary leading-relaxed mb-4">
          Peter Levine, the creator of Somatic Experiencing, introduced a principle called
          titration -- borrowed from chemistry, where a powerful reagent is added drop by drop,
          not all at once. In trauma work, titration means approaching difficult material in
          small, manageable doses, always interspersed with periods of settling and resourcing.
          The opposite of titration is flooding -- overwhelming the nervous system with more
          than it can process. Flooding can look like progress. It is not. It is retraumatization
          wearing the mask of healing.
        </p>
        <p className="font-reading text-ink-secondary leading-relaxed">
          This is one of the core principles of Tapasya: fast progress in trauma work is a
          warning sign, not a celebration. If you are racing through this material, we gently
          ask you to pause. Not because something is wrong with you. Because your nervous system
          deserves the time it needs.
        </p>
      </section>

      <VisualStepExplainer
        title="Rushing vs. titrated healing"
        steps={[
          {
            visual: (
              <div className="flex flex-col items-center gap-4 py-4">
                <div className="grid grid-cols-2 gap-4 max-w-sm">
                  <div className="bg-surface rounded-calm p-3 border border-line-soft">
                    <p className="text-xs font-ui font-medium text-ink-primary mb-2">Rushing</p>
                    <motion.div className="space-y-1">
                      {[
                        { h: 30 }, { h: 45 }, { h: 60 }, { h: 80 },
                      ].map((item, i) => (
                        <motion.div
                          key={i}
                          className="rounded-sm"
                          style={{ height: 4, backgroundColor: AMBER }}
                          animate={{ width: ['0%', `${item.h}%`] }}
                          transition={{ delay: i * 0.15, duration: 0.3 }}
                        />
                      ))}
                    </motion.div>
                    <div className="mt-2 space-y-1">
                      {[
                        'All material at once',
                        'No time to settle',
                        'Overwhelm builds',
                        'Looks fast, costs more',
                      ].map((item, i) => (
                        <p key={i} className="text-[9px] text-ink-tertiary">{item}</p>
                      ))}
                    </div>
                  </div>
                  <div className="bg-surface rounded-calm p-3 border border-line-soft">
                    <p className="text-xs font-ui font-medium text-ink-primary mb-2">Titrated</p>
                    <motion.div className="space-y-1">
                      {[
                        { h: 15 }, { h: 5 }, { h: 20 }, { h: 5 }, { h: 25 }, { h: 5 }, { h: 30 },
                      ].map((item, i) => (
                        <motion.div
                          key={i}
                          className="rounded-sm"
                          style={{
                            height: 4,
                            backgroundColor: i % 2 === 0 ? SAGE : `${SAGE}30`,
                          }}
                          animate={{ width: ['0%', `${item.h}%`] }}
                          transition={{ delay: i * 0.15, duration: 0.3 }}
                        />
                      ))}
                    </motion.div>
                    <div className="mt-2 space-y-1">
                      {[
                        'Small doses',
                        'Resourcing between',
                        'System can integrate',
                        'Slower, but lasting',
                      ].map((item, i) => (
                        <p key={i} className="text-[9px] text-ink-tertiary">{item}</p>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            ),
            caption:
              'Rushing through trauma material can look like progress, but the nervous system has not had time to integrate what it encountered. Titration respects the body\'s processing speed. Small doses, interspersed with settling. That is how lasting change happens.',
          },
          {
            visual: (
              <div className="flex flex-col items-center gap-3 py-4">
                <div
                  className="rounded-calm border-2 p-4 max-w-xs text-center"
                  style={{ borderColor: AMBER, backgroundColor: `${AMBER}08` }}
                >
                  <p className="text-xs font-ui font-medium mb-2" style={{ color: AMBER }}>
                    Fast progress = warning sign
                  </p>
                  <div className="space-y-2">
                    {[
                      'Completing all trauma lessons in a single sitting',
                      'Feeling "fine" after every difficult topic',
                      'Pushing through discomfort to get to the next lesson',
                      'Intellectualizing without feeling anything in the body',
                      'Wanting to be "done" with healing',
                    ].map((item, i) => (
                      <motion.div
                        key={i}
                        className="flex items-start gap-2"
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        transition={{ delay: i * 0.1 }}
                      >
                        <div className="w-1.5 h-1.5 rounded-full flex-shrink-0 mt-1" style={{ backgroundColor: AMBER }} />
                        <p className="text-[10px] text-ink-tertiary text-left leading-snug">{item}</p>
                      </motion.div>
                    ))}
                  </div>
                </div>
                <p className="text-xs font-ui text-ink-tertiary mt-2 max-w-xs text-center">
                  These are not signs of strength. They may be signs that a protective part
                  is keeping you at a safe distance from the material.
                </p>
              </div>
            ),
            caption:
              'If you recognize any of these patterns in yourself, that is not something to feel bad about. It is information. Protective parts that keep you moving fast are doing their job. But healing asks us to slow down enough to actually feel what is there.',
          },
        ]}
      />

      <section className="my-8 max-w-reading mx-auto">
        <p className="font-reading text-ink-secondary leading-relaxed">
          Levine often reminds us that trauma is not in the event. It is in the nervous
          system. And the nervous system heals at its own pace, not ours. When we try to
          force it to go faster, we are repeating the original dynamic of trauma: overriding
          the body's signals in the name of a goal. Slow is not a limitation. Slow is how
          the body says, "I am ready for the next piece, but not all of it at once." Honoring
          that is one of the bravest things you can do.
        </p>
      </section>

      <InteractiveQuiz
        questions={[
          {
            prompt: 'In trauma healing, titration means:',
            options: [
              { id: 'fast', label: 'Processing as much material as possible quickly', correct: false },
              { id: 'drops', label: 'Approaching difficult material in small, manageable doses', correct: true },
              { id: 'avoid', label: 'Avoiding difficult material entirely', correct: false },
            ],
          },
          {
            prompt: 'Fast progress in trauma work is best understood as:',
            options: [
              { id: 'strength', label: 'A sign of resilience and determination', correct: false },
              { id: 'warning', label: 'A warning sign that the nervous system may be bypassed', correct: true },
              { id: 'normal', label: 'Normal and expected for motivated learners', correct: false },
            ],
          },
        ]}
      />

      <FeynmanCheck
        id="pacing-why-slow-feynman"
        prompt="Explain to someone who is frustrated by the slow pace of healing why the nervous system cannot be rushed, and why fast progress might actually be a warning sign."
        rubric={[
          'You described titration and why small doses matter.',
          'You distinguished between flooding and genuine progress.',
          'You framed the slow pace as the body\'s wisdom, not a limitation.',
          'Your tone was compassionate toward the frustration.',
        ]}
      />

      <div className="flex justify-center my-8">
        <BreathingDot size={48} />
      </div>

      <footer className="mt-16 pt-8 border-t border-line-soft">
        <div className="flex items-center justify-between">
          <div>
            <p className="text-sm text-ink-tertiary font-ui">Lesson 1 of 5 &middot; Pacing and Integration</p>
            <p className="text-sm text-ink-secondary font-ui mt-1">Next: Titration</p>
          </div>
          <button onClick={onComplete} className="btn btn-primary">Continue</button>
        </div>
      </footer>
    </article>
  )
}
