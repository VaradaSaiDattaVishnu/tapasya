import { motion } from 'framer-motion'
import {
  FeynmanCheck,
  ReflectionJournal,
  BreathingDot,
} from '../../../components/widgets'
import { VisualStepExplainer } from '../../../components/visuals'

/**
 * Lesson 5 -- Reflection
 * Looking back at the entire trauma pillar.
 * There is no "done" -- only continuing. Final module of the trauma pillar.
 */

const SAGE = '#4F7A5A'
const AMBER = '#B89466'

export default function Lesson5_Reflection({
  onComplete,
  learnTerm,
  addJournalEntry,
  savePromptAnswer,
}) {
  return (
    <article className="px-6 py-12 max-w-3xl mx-auto">
      <header className="mb-8 text-center">
        <h1 className="font-ui text-ink-primary text-3xl font-bold mb-2">
          Reflection
        </h1>
        <p className="font-ui text-ink-secondary text-lg">
          Looking back. Looking inward. There is no "done" -- only continuing.
        </p>
      </header>

      <div className="bg-surface rounded-gentle border border-line-soft p-4 mb-8 max-w-md mx-auto text-center">
        <p className="font-ui text-sm text-ink-secondary">
          You can stop anytime. The stop button is always available.
        </p>
      </div>

      <section className="my-8 max-w-reading mx-auto">
        <p className="font-reading text-ink-secondary leading-relaxed mb-4">
          You have arrived at the final lesson of the trauma pillar. Not the end of healing --
          there is no such thing. But a place to pause, look back, and notice what has shifted.
          The fact that you are here, that you have moved through this material at whatever pace
          felt right, is worthy of acknowledgment. Not celebration in the performative sense.
          Not a badge or a score. Just a quiet recognition: you showed up for yourself. That
          matters.
        </p>
        <p className="font-reading text-ink-secondary leading-relaxed mb-4">
          Through this pillar, you have explored complex PTSD and what it does to the developing
          self. You have learned about the window of tolerance and how the nervous system
          regulates -- and dysregulates. You have met the fawn response and recognized it as
          survival, not personality. You have explored polyvagal theory and the body's layered
          system for detecting safety and danger. You have considered parts mapping -- the idea
          that you are a system of parts, each with its own history and role. You have thought
          about finding a therapist and what that search looks like. And now, pacing -- the
          recognition that all of this work must happen at the speed your body can sustain.
        </p>
        <p className="font-reading text-ink-secondary leading-relaxed">
          Some of this material may have landed deeply. Some may have skimmed the surface. Some
          may have activated something you were not expecting. All of these responses are valid.
          There is no correct way to receive this information. There is only your way.
        </p>
      </section>

      <VisualStepExplainer
        title="The terrain you have covered"
        steps={[
          {
            visual: (
              <div className="flex flex-col items-center gap-3 py-4">
                <div className="space-y-2 max-w-xs w-full">
                  {[
                    { module: 'Complex PTSD', essence: 'Understanding what happened to you, not what is wrong with you' },
                    { module: 'Window of Tolerance', essence: 'Learning to notice where you are in your nervous system' },
                    { module: 'Fawn Response', essence: 'Recognizing survival strategies that hide as personality' },
                    { module: 'Polyvagal Theory', essence: 'The body\'s ancient system for safety and connection' },
                    { module: 'Parts Mapping', essence: 'Meeting your internal system with compassion' },
                    { module: 'Finding a Therapist', essence: 'When another person\'s presence is part of the healing' },
                    { module: 'Pacing and Integration', essence: 'Honoring your body\'s pace as the right pace' },
                  ].map((item, i) => (
                    <motion.div
                      key={i}
                      className="flex items-start gap-3 bg-surface rounded-calm px-3 py-2 border border-line-soft"
                      initial={{ opacity: 0, y: 6 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: i * 0.12 }}
                    >
                      <div
                        className="w-5 h-5 rounded-full flex-shrink-0 flex items-center justify-center mt-0.5"
                        style={{ backgroundColor: `${SAGE}20` }}
                      >
                        <div className="w-2 h-2 rounded-full" style={{ backgroundColor: SAGE }} />
                      </div>
                      <div>
                        <p className="text-xs font-ui font-medium text-ink-primary">{item.module}</p>
                        <p className="text-[10px] text-ink-tertiary mt-0.5">{item.essence}</p>
                      </div>
                    </motion.div>
                  ))}
                </div>
              </div>
            ),
            caption:
              'Each of these modules offered a different lens on the same truth: you adapted to survive, and those adaptations were intelligent. Now you are learning that you have more options than survival. That is not a small thing.',
          },
          {
            visual: (
              <div className="flex flex-col items-center gap-4 py-6">
                <div className="max-w-xs text-center">
                  <motion.div
                    className="w-16 h-16 rounded-full mx-auto mb-4 flex items-center justify-center"
                    style={{ backgroundColor: `${SAGE}15`, border: `2px solid ${SAGE}40` }}
                    animate={{
                      scale: [1, 1.05, 1],
                      opacity: [0.8, 1, 0.8],
                    }}
                    transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut' }}
                  >
                    <motion.div
                      className="w-8 h-8 rounded-full"
                      style={{ backgroundColor: `${SAGE}30` }}
                      animate={{
                        scale: [1, 1.1, 1],
                      }}
                      transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut', delay: 0.5 }}
                    />
                  </motion.div>
                  <p className="text-xs font-ui text-ink-secondary leading-relaxed">
                    Healing is not a destination you arrive at. It is a process that continues.
                    Some days you will feel it clearly. Other days you will wonder if anything
                    has changed. Both days count.
                  </p>
                </div>
              </div>
            ),
            caption:
              'There is no finish line. There is no moment when you are "healed" and the work is over. There is only the ongoing practice of being present with yourself, with increasing gentleness and decreasing fear. That practice is lifelong, and it is enough.',
          },
        ]}
      />

      <section className="my-8 max-w-reading mx-auto">
        <p className="font-reading text-ink-secondary leading-relaxed mb-4">
          As you leave this pillar, here are a few things we hope you carry with you. First:
          what happened to you was not your fault, and the ways you adapted were not failures.
          They were the best solutions available to a nervous system in an impossible situation.
          Second: you are allowed to go slowly, to pause, to come back, to leave again. There
          is no pace that is too slow. Third: you do not have to do this alone. Whether that
          means therapy, a trusted friend, a community, or simply this app -- connection is
          part of the medicine.
        </p>
        <p className="font-reading text-ink-secondary leading-relaxed">
          And finally: you are not broken. You never were. You are a nervous system that
          learned to protect itself in extraordinary circumstances, and you are now -- at
          your own pace, in your own way -- learning that you have more options than you once
          did. That is not fixing what is broken. That is expanding what is possible. We are
          honored to have been part of this journey with you.
        </p>
      </section>

      {/* ---- BREATHING DOT -- extended practice ---- */}
      <section className="my-10 text-center">
        <p className="font-ui text-sm text-ink-secondary mb-4">
          Take a moment. Breathe. Feel your feet on the ground. You have done important work.
        </p>
        <div className="flex justify-center">
          <BreathingDot size={80} />
        </div>
        <p className="font-ui text-xs text-ink-tertiary mt-4">
          Stay as long as you need.
        </p>
      </section>

      <section className="my-10">
        <ReflectionJournal
          prompt="Looking back at the entire trauma pillar: what has shifted in you? What understanding has deepened? What remains tender or unresolved -- and can you hold that with gentleness rather than urgency? Write whatever comes. There is no wrong response."
          lessonId="trauma.pacing-integration.reflection"
          onSave={addJournalEntry}
        />
      </section>

      <FeynmanCheck
        id="pacing-reflection-feynman"
        prompt="Teach someone who is just beginning their healing journey what you have learned about pacing. What would you want them to know about going slowly, about titration, about trusting their own pace?"
        rubric={[
          'You conveyed why slow is not a limitation but a form of wisdom.',
          'You named titration or pendulation as practical tools.',
          'You gave permission for any pace, including stopping.',
          'Your tone carried the gentleness you learned in this pillar.',
        ]}
      />

      <div className="flex justify-center my-8">
        <BreathingDot size={48} />
      </div>

      <footer className="mt-16 pt-8 border-t border-line-soft">
        <div className="flex items-center justify-between">
          <div>
            <p className="text-sm text-ink-tertiary font-ui">Lesson 5 of 5 &middot; Pacing and Integration</p>
            <p className="text-sm text-ink-secondary font-ui mt-1">
              Trauma pillar complete. You can return anytime.
            </p>
          </div>
          <button onClick={onComplete} className="btn btn-primary">Complete Pillar</button>
        </div>
      </footer>
    </article>
  )
}
