import { motion } from 'framer-motion'
import {
  FeynmanCheck,
  ReflectionJournal,
  BranchScenario,
} from '../../../components/widgets'
import {
  VisualStepExplainer,
} from '../../../components/visuals'

/**
 * Lesson 3 -- Avoiding Projection
 * The danger of projecting your own cultural norms onto others.
 * "They seem cold" might mean "they follow different display rules."
 */

export default function Lesson3_AvoidingProjection({
  onComplete,
  learnTerm,
  addJournalEntry,
  savePromptAnswer,
}) {
  return (
    <article className="px-6 py-12 max-w-3xl mx-auto">
      {/* ---- TITLE ---- */}
      <header className="mb-8 text-center">
        <h1 className="font-ui text-ink-primary text-3xl font-bold mb-2">
          The Projection Trap
        </h1>
        <p className="font-ui text-ink-secondary text-lg">
          "They seem cold" might mean "they follow different display rules than I do."
        </p>
      </header>

      {/* Research text */}
      <section className="my-8 max-w-2xl mx-auto">
        <p className="font-reading text-ink-secondary leading-relaxed mb-4">
          Projection in this context does not refer to the psychoanalytic defense
          mechanism. It refers to something more basic: the tendency to interpret
          other people's behavior through your own cultural framework and to treat
          that interpretation as objective reality. When you think "she seems
          disinterested," you are measuring her behavior against your internal
          baseline for what interest looks like. That baseline is culturally
          constructed.
        </p>
        <p className="font-reading text-ink-secondary leading-relaxed mb-4">
          This matters because cultural projection masquerades as observation. It
          feels like you are seeing clearly when you are actually seeing through a
          filter. "He was rude" feels like a fact. But "rude" is a judgment that
          depends entirely on shared norms about directness, volume, eye contact,
          and personal space. Without shared norms, the judgment is meaningless --
          or worse, harmful.
        </p>
        <p className="font-reading text-ink-secondary leading-relaxed">
          The antidote is not cultural relativism (nothing is ever rude) but
          cultural humility: the practice of pausing before your judgment and
          asking, "Is this behavior actually problematic, or does it just violate
          my expectations?" Sometimes the answer is "both." Sometimes it is
          "only my expectations." The pause is what matters.
        </p>
      </section>

      {/* ---- VISUAL EXPLAINER ---- */}
      <VisualStepExplainer
        title="The projection loop"
        steps={[
          {
            visual: (
              <div className="flex flex-col items-center gap-3 py-4">
                <div className="space-y-2 w-full max-w-sm">
                  {[
                    { step: '1', label: 'Observe', desc: 'You notice a behavior (e.g., someone does not make eye contact)', color: '#4F7A5A' },
                    { step: '2', label: 'Filter', desc: 'You run it through your cultural baseline ("eye contact = engagement")', color: '#B89466' },
                    { step: '3', label: 'Judge', desc: 'You generate a conclusion ("they are not engaged")', color: '#B89466' },
                    { step: '4', label: 'Treat as fact', desc: 'You act on the conclusion as if it were objective', color: '#B89466' },
                  ].map((item, i) => (
                    <motion.div
                      key={item.step}
                      className="flex items-center gap-3 bg-surface rounded-calm p-3 border-l-3"
                      style={{ borderLeftWidth: '3px', borderLeftColor: item.color }}
                      initial={{ opacity: 0, x: -10 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: i * 0.3 }}
                    >
                      <div>
                        <p className="text-[10px] font-ui font-semibold" style={{ color: item.color }}>
                          Step {item.step}: {item.label}
                        </p>
                        <p className="text-[10px] font-reading text-ink-tertiary">{item.desc}</p>
                      </div>
                    </motion.div>
                  ))}
                </div>
                <div className="mt-2 p-3 rounded-calm max-w-sm w-full" style={{ backgroundColor: 'rgba(79,122,90,0.06)' }}>
                  <p className="text-[10px] font-ui font-semibold mb-1" style={{ color: '#4F7A5A' }}>The intervention</p>
                  <p className="text-[9px] font-reading text-ink-secondary">
                    Insert a pause between Step 2 and Step 3. Ask: "Is my filter the only valid one here?"
                  </p>
                </div>
              </div>
            ),
            caption:
              'Projection follows a predictable sequence: observe, filter through your norms, judge, and act. The intervention point is between filtering and judging -- that is where curiosity can replace certainty.',
          },
          {
            visual: (
              <div className="flex flex-col items-center gap-3 py-4">
                <div className="bg-surface rounded-calm p-5 border border-line-soft max-w-md w-full">
                  <p className="font-ui text-xs font-semibold text-ink-primary mb-3 text-center">
                    Same behavior, two readings
                  </p>
                  <div className="space-y-3">
                    {[
                      {
                        behavior: 'A colleague does not smile during introductions',
                        projection: '"They are unfriendly or do not like me"',
                        calibrated: '"In their context, smiling at strangers may not be the norm. It does not indicate dislike."',
                      },
                      {
                        behavior: 'Someone arrives 20 minutes after the stated time',
                        projection: '"They are disrespectful of my time"',
                        calibrated: '"Their relationship with clock time may be different. I can share my expectations without assigning moral failure."',
                      },
                      {
                        behavior: 'A person stands very close during conversation',
                        projection: '"They are invading my space"',
                        calibrated: '"Their comfortable conversation distance may be closer than mine. This is cultural, not aggressive."',
                      },
                    ].map((item, i) => (
                      <div key={i} className="space-y-1.5">
                        <p className="text-[10px] font-ui font-semibold text-ink-primary">{item.behavior}</p>
                        <div className="grid grid-cols-2 gap-2">
                          <div className="p-2 rounded-calm" style={{ backgroundColor: 'rgba(184,148,102,0.06)' }}>
                            <p className="text-[8px] font-ui" style={{ color: '#B89466' }}>Projection</p>
                            <p className="text-[9px] font-reading text-ink-secondary">{item.projection}</p>
                          </div>
                          <div className="p-2 rounded-calm" style={{ backgroundColor: 'rgba(79,122,90,0.06)' }}>
                            <p className="text-[8px] font-ui" style={{ color: '#4F7A5A' }}>Calibrated</p>
                            <p className="text-[9px] font-reading text-ink-secondary">{item.calibrated}</p>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            ),
            caption:
              'The calibrated reading is not always correct either. But it opens space for curiosity instead of closing with judgment. That space is where understanding becomes possible.',
          },
        ]}
      />

      {/* ---- BRANCH SCENARIO ---- */}
      <section className="my-10">
        <BranchScenario
          id="avoiding-projection-scenario"
          scenario='You are working on a project with a colleague from a different cultural background. When you present your work, they say "This is very interesting" with a neutral expression and do not offer specific feedback. In your experience, this kind of response means lukewarm enthusiasm at best. You feel deflated.'
          branches={[
            {
              label: 'Pause and consider: "Interesting" and a neutral expression might mean something different in their communication style. Ask directly: "What aspects would you want to change or develop further?"',
              outcome: 'You caught the projection loop: your deflation came from your cultural baseline ("neutral = unimpressed"), not from their actual assessment. Asking a direct, specific question bridges the context gap without assuming.',
              ethicalScore: 'high',
            },
            {
              label: 'Assume they were unimpressed and rework the entire presentation.',
              outcome: 'You acted on your projection as if it were fact. You may be solving a problem that does not exist, wasting effort, and potentially undermining your own work based on a misreading.',
              ethicalScore: 'low',
            },
            {
              label: 'Complain to another colleague: "They clearly did not like my work but would not just say so."',
              outcome: 'Now the projection has become a narrative you are spreading. You have assigned intent ("would not just say so") based on your own display rules. This damages trust and creates a story that may have no basis in their actual experience.',
              ethicalScore: 'low',
            },
          ]}
        />
      </section>

      {/* ---- FeynmanCheck ---- */}
      <FeynmanCheck
        id="cultural-calibration-projection-feynman"
        prompt="Explain the projection trap to someone: how your own cultural baseline can make you misread someone else's behavior. Use a specific example and describe the intervention point where curiosity can replace judgment."
        rubric={[
          'You described the projection sequence: observe, filter, judge, act.',
          'You gave a concrete example of cultural projection.',
          'You identified the intervention point between filtering and judging.',
          'You distinguished cultural humility from cultural relativism.',
        ]}
      />

      {/* ---- ReflectionJournal ---- */}
      <section className="my-10">
        <ReflectionJournal
          prompt="Think of a time you may have misread someone from a different cultural background. What was the behavior? What did you conclude? Looking back, what alternative explanation is possible? This is not about self-blame -- it is about expanding your awareness for next time."
          lessonId="reading-people.cultural-calibration.avoiding-projection"
          onSave={addJournalEntry}
        />
      </section>

      {/* ---- Footer ---- */}
      <footer className="mt-16 pt-8 border-t border-line-soft">
        <div className="flex items-center justify-between">
          <div>
            <p className="text-sm text-ink-tertiary font-ui">
              Lesson 3 of 4 &middot; Cultural Calibration
            </p>
            <p className="text-sm text-ink-secondary font-ui mt-1">
              Next: Reflection
            </p>
          </div>
          <button onClick={onComplete} className="btn btn-primary">
            Continue
          </button>
        </div>
      </footer>
    </article>
  )
}
