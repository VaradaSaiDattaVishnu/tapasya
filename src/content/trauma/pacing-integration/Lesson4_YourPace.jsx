import { motion } from 'framer-motion'
import {
  FeynmanCheck,
  DragMatch,
  BranchScenario,
  BreathingDot,
} from '../../../components/widgets'
import { VisualStepExplainer } from '../../../components/visuals'

/**
 * Lesson 4 -- Your Pace Is the Right Pace
 * No timeline. Signs of integration vs signs of overload.
 * BranchScenario and DragMatch.
 */

const SAGE = '#4F7A5A'
const AMBER = '#B89466'

export default function Lesson4_YourPace({
  onComplete,
  learnTerm,
  addJournalEntry,
  savePromptAnswer,
}) {
  return (
    <article className="px-6 py-12 max-w-3xl mx-auto">
      <header className="mb-8 text-center">
        <h1 className="font-ui text-ink-primary text-3xl font-bold mb-2">
          Your Pace Is the Right Pace
        </h1>
        <p className="font-ui text-ink-secondary text-lg">
          There is no timeline. There is only what your body can hold today.
        </p>
      </header>

      <div className="bg-surface rounded-gentle border border-line-soft p-4 mb-8 max-w-md mx-auto text-center">
        <p className="font-ui text-sm text-ink-secondary">
          You can stop anytime. The stop button is always available.
        </p>
      </div>

      <section className="my-8 max-w-reading mx-auto">
        <p className="font-reading text-ink-secondary leading-relaxed mb-4">
          There is no standard timeline for healing. No milestone chart. No schedule that
          says "by month three, you should feel this way." Every nervous system carries a
          unique history, a unique set of adaptations, and a unique pace of integration. What
          takes one person six months may take another person six years, and neither is doing
          it wrong. Comparison is not useful here. The only meaningful question is: am I
          moving in a direction that feels true for me, at a pace my body can sustain?
        </p>
        <p className="font-reading text-ink-secondary leading-relaxed mb-4">
          Integration is the word we use for the process by which something difficult becomes
          part of your story without overwhelming your present. An integrated memory can be
          recalled without the body going into full activation. An integrated pattern can be
          noticed without being hijacked by it. Integration does not mean the memory stops
          hurting. It means the hurt has a place. It is held, not holding you hostage.
        </p>
        <p className="font-reading text-ink-secondary leading-relaxed">
          Knowing the difference between integration and overload is essential for pacing
          yourself wisely. Both can look like "doing the work." But they feel very different
          in the body.
        </p>
      </section>

      <VisualStepExplainer
        title="Integration vs. overload"
        steps={[
          {
            visual: (
              <div className="flex flex-col items-center gap-4 py-4">
                <div className="grid grid-cols-2 gap-4 max-w-sm">
                  <div className="bg-surface rounded-calm p-3 border-2" style={{ borderColor: SAGE }}>
                    <p className="text-xs font-ui font-medium mb-2" style={{ color: SAGE }}>
                      Signs of integration
                    </p>
                    <div className="space-y-1.5">
                      {[
                        'You can talk about difficult things without flooding',
                        'Your window of tolerance is wider than before',
                        'You notice patterns and have choice about them',
                        'You can feel without being consumed',
                        'You return to baseline after activation',
                        'Relationships feel slightly safer',
                      ].map((item, i) => (
                        <motion.div
                          key={i}
                          className="flex items-start gap-2"
                          initial={{ opacity: 0 }}
                          animate={{ opacity: 1 }}
                          transition={{ delay: i * 0.08 }}
                        >
                          <div className="w-1.5 h-1.5 rounded-full flex-shrink-0 mt-1" style={{ backgroundColor: SAGE }} />
                          <p className="text-[10px] text-ink-tertiary leading-snug">{item}</p>
                        </motion.div>
                      ))}
                    </div>
                  </div>
                  <div className="bg-surface rounded-calm p-3 border-2" style={{ borderColor: AMBER }}>
                    <p className="text-xs font-ui font-medium mb-2" style={{ color: AMBER }}>
                      Signs of overload
                    </p>
                    <div className="space-y-1.5">
                      {[
                        'Increasing nightmares or flashbacks',
                        'Numbness or dissociation is growing',
                        'You feel worse and it is not lifting',
                        'Relationships are more strained, not less',
                        'You cannot stop thinking about trauma material',
                        'Basic functioning is declining',
                      ].map((item, i) => (
                        <motion.div
                          key={i}
                          className="flex items-start gap-2"
                          initial={{ opacity: 0 }}
                          animate={{ opacity: 1 }}
                          transition={{ delay: i * 0.08 + 0.5 }}
                        >
                          <div className="w-1.5 h-1.5 rounded-full flex-shrink-0 mt-1" style={{ backgroundColor: AMBER }} />
                          <p className="text-[10px] text-ink-tertiary leading-snug">{item}</p>
                        </motion.div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            ),
            caption:
              'Integration feels like slowly gaining ground. Overload feels like losing it. Both involve difficult feelings, but integration comes with a growing sense of capacity, while overload comes with a shrinking one. If you are in overload, the answer is not to push harder. It is to pull back and resource.',
          },
        ]}
      />

      {/* ---- DRAG MATCH ---- */}
      <section className="my-10">
        <h2 className="font-ui text-ink-primary text-lg font-semibold text-center mb-2">
          Integration or overload?
        </h2>
        <p className="font-ui text-xs text-ink-tertiary text-center mb-6">
          Match each experience to its category
        </p>
        <DragMatch
          id="integration-vs-overload-drag"
          pairs={[
            { left: 'Noticing a trigger without being hijacked by it', right: 'Integration' },
            { left: 'Increasing nightmares that persist for weeks', right: 'Overload' },
            { left: 'Feeling sad about the past without losing the present', right: 'Integration' },
            { left: 'Cannot stop thinking about traumatic material between sessions', right: 'Overload' },
            { left: 'Choosing a different response in a familiar pattern', right: 'Integration' },
            { left: 'Numbness and disconnection growing stronger over time', right: 'Overload' },
          ]}
        />
      </section>

      {/* ---- BRANCH SCENARIO ---- */}
      <section className="my-10">
        <BranchScenario
          id="pause-vs-push-scenario"
          scenario="You have been working through the trauma pillar for a few weeks. Today, you notice you feel exhausted, easily irritated, and are having trouble sleeping. You have two more lessons in this module."
          branches={[
            {
              id: 'push',
              label: 'I push through to finish the module. I have come this far.',
              feedback: 'The desire to finish is understandable. But notice what your body is telling you: exhaustion, irritability, disrupted sleep. These are signs of overload, not just tiredness. Pushing through when your system is asking for rest repeats the pattern of overriding your own signals. The module will be here when you are ready.',
            },
            {
              id: 'pause',
              label: 'I take a break. The lessons are not going anywhere.',
              feedback: 'This is pacing in action. Recognizing when your system has had enough and choosing to honor that signal -- even when part of you wants to keep going -- is one of the most important skills in trauma work. Pausing is not quitting. It is integrating.',
            },
            {
              id: 'resource',
              label: 'I do something resourcing -- a walk, a breath, time with a safe person -- and see how I feel tomorrow',
              feedback: 'Beautiful. You are treating yourself the way titration suggests: when activation is high, resource. Let the system settle. Then check in again. You are not avoiding the work. You are creating the conditions for the work to actually land.',
            },
          ]}
          onAnswer={savePromptAnswer}
        />
      </section>

      <section className="my-8 max-w-reading mx-auto">
        <p className="font-reading text-ink-secondary leading-relaxed">
          Your pace is not something to be ashamed of, no matter how slow it feels. Some
          people need months between lessons. Some people need to repeat the same lesson
          several times before it integrates. Some people need to step away from the trauma
          track entirely for a while and spend time in memory, or observation, or the second
          brain pillar -- letting their system breathe before returning. All of these are valid
          pacing strategies. The only wrong pace is the one that ignores what your body is
          telling you.
        </p>
      </section>

      <FeynmanCheck
        id="pacing-your-pace-feynman"
        prompt="Explain to someone who feels behind in their healing -- who compares their pace to others and feels inadequate -- why their pace is the right pace for them."
        rubric={[
          'You named comparison as unhelpful in trauma healing.',
          'You described the difference between integration and overload.',
          'You gave permission for any pace, including pausing.',
          'Your tone conveyed genuine respect for the person\'s journey.',
        ]}
      />

      <div className="flex justify-center my-8">
        <BreathingDot size={48} />
      </div>

      <footer className="mt-16 pt-8 border-t border-line-soft">
        <div className="flex items-center justify-between">
          <div>
            <p className="text-sm text-ink-tertiary font-ui">Lesson 4 of 5 &middot; Pacing and Integration</p>
            <p className="text-sm text-ink-secondary font-ui mt-1">Next: Reflection -- the journey so far</p>
          </div>
          <button onClick={onComplete} className="btn btn-primary">Continue</button>
        </div>
      </footer>
    </article>
  )
}
