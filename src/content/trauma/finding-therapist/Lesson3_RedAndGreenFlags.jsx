import { motion } from 'framer-motion'
import {
  FeynmanCheck,
  DragMatch,
  BranchScenario,
  BreathingDot,
} from '../../../components/widgets'
import { VisualStepExplainer } from '../../../components/visuals'

/**
 * Lesson 3 -- Green Flags and Amber Flags
 * What to look for (and watch out for) in a therapist.
 * Uses sage/amber, never red.
 */

const SAGE = '#4F7A5A'
const AMBER = '#B89466'

export default function Lesson3_RedAndGreenFlags({
  onComplete,
  learnTerm,
  addJournalEntry,
  savePromptAnswer,
}) {
  return (
    <article className="px-6 py-12 max-w-3xl mx-auto">
      <header className="mb-8 text-center">
        <h1 className="font-ui text-ink-primary text-3xl font-bold mb-2">
          Green Flags and Amber Flags
        </h1>
        <p className="font-ui text-ink-secondary text-lg">
          What to look for -- and what to gently watch out for.
        </p>
      </header>

      <div className="bg-surface rounded-gentle border border-line-soft p-4 mb-8 max-w-md mx-auto text-center">
        <p className="font-ui text-sm text-ink-secondary">
          You can stop anytime. The stop button is always available.
        </p>
      </div>

      <section className="my-8 max-w-reading mx-auto">
        <p className="font-reading text-ink-secondary leading-relaxed mb-4">
          Not every therapist is the right therapist for you. Not every therapist is even a
          good therapist. This is important to say plainly, because many people -- especially
          those with fawn responses or histories of deferring to authority -- will override
          their own discomfort and stay with a therapist who is not serving them. You are
          allowed to evaluate your therapist. You are allowed to notice when something does not
          feel right. That noticing is not pathology. It is discernment.
        </p>
        <p className="font-reading text-ink-secondary leading-relaxed">
          The following flags are not rules. They are patterns worth paying attention to. A
          single amber flag does not necessarily mean a bad therapist -- context matters. But
          a pattern of amber flags, or even one that involves a boundary violation, is worth
          taking seriously. Trust your body. If your nervous system is consistently signaling
          discomfort, that signal deserves attention.
        </p>
      </section>

      <VisualStepExplainer
        title="What to look for"
        steps={[
          {
            visual: (
              <div className="flex flex-col items-center gap-4 py-4">
                <div className="grid grid-cols-2 gap-4 max-w-sm">
                  <div className="bg-surface rounded-calm p-3 border-2" style={{ borderColor: SAGE }}>
                    <p className="text-xs font-ui font-medium mb-2" style={{ color: SAGE }}>
                      Green flags
                    </p>
                    <div className="space-y-1.5">
                      {[
                        'Asks about your pace and comfort',
                        'Explains their approach clearly',
                        'Checks in during and after sessions',
                        'Welcomes your questions',
                        'Respects your "no" and your pauses',
                        'Has specific trauma training',
                        'Acknowledges their own limits',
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
                      Amber flags
                    </p>
                    <div className="space-y-1.5">
                      {[
                        'Pushes you to go faster than feels safe',
                        'Dismisses your feelings or experiences',
                        'Is rigid about a single approach',
                        'Shares too much about their own life',
                        'Makes you feel judged or ashamed',
                        'Crosses boundaries (time, touch, dual roles)',
                        'Becomes defensive when you give feedback',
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
              'Green flags point to a therapist who treats you as the expert on your own experience. Amber flags suggest a therapist who may be working from their own agenda rather than yours. Trust what your body tells you.',
          },
        ]}
      />

      <section className="my-8 max-w-reading mx-auto">
        <p className="font-reading text-ink-secondary leading-relaxed mb-4">
          Trauma-informed therapy has a specific meaning. It means the therapist understands
          that trauma shapes the nervous system, not just the mind. It means they know that
          going too fast can retraumatize. It means they prioritize safety and stabilization
          before diving into trauma material. It means they understand that your survival
          strategies -- freezing, fawning, dissociating -- are adaptations, not disorders. Not
          every therapist who says they work with trauma actually has this training. It is okay
          to ask what their specific training and experience with trauma looks like.
        </p>
        <p className="font-reading text-ink-secondary leading-relaxed">
          One particularly important green flag: a therapist who checks in regularly about
          how the therapy itself feels to you. "How are you feeling about our work together?"
          "Was that exercise too much?" "Is there anything you wish I would do differently?"
          These questions signal a therapist who understands that the therapeutic relationship
          is not a hierarchy -- it is a collaboration.
        </p>
      </section>

      {/* ---- DRAG MATCH: Sort flags ---- */}
      <section className="my-10">
        <h2 className="font-ui text-ink-primary text-lg font-semibold text-center mb-2">
          Sort the flags
        </h2>
        <p className="font-ui text-xs text-ink-tertiary text-center mb-6">
          Match each therapist behavior to its category
        </p>
        <DragMatch
          id="therapist-flags-drag"
          pairs={[
            { left: 'Explains their approach and invites questions', right: 'Green flag' },
            { left: 'Pushes you to revisit traumatic material before you feel ready', right: 'Amber flag' },
            { left: 'Checks in about pacing: "Was that too much?"', right: 'Green flag' },
            { left: 'Becomes defensive when you express discomfort', right: 'Amber flag' },
            { left: 'Respects your decision to pause or stop', right: 'Green flag' },
            { left: 'Tells you what you should feel about your experience', right: 'Amber flag' },
          ]}
        />
      </section>

      {/* ---- BRANCH SCENARIO ---- */}
      <section className="my-10">
        <BranchScenario
          id="therapist-evaluation-scenario"
          scenario="You have been seeing a therapist for a few sessions. In today's session, they push you to discuss a traumatic event in detail. You feel your body tightening and your mind going blank. When you say you are not ready, they respond: 'Sometimes we need to push through the discomfort to make progress.'"
          branches={[
            {
              id: 'defer',
              label: 'I defer to their expertise and push through',
              feedback: 'This is understandable, especially if you have a history of deferring to authority figures. But notice what happened: your body sent a clear signal (tightening, blanking out), you voiced a boundary ("I am not ready"), and it was overridden. In trauma-informed therapy, your nervous system\'s signals are always honored. This is an amber flag.',
            },
            {
              id: 'question',
              label: 'I tell them I hear their perspective but need to go slower',
              feedback: 'This takes courage, especially in a power-differential relationship like therapy. Reasserting your boundary after it was pushed is an act of self-advocacy. How the therapist responds to your reassertion tells you a great deal. A good therapist will respect it and adjust.',
            },
            {
              id: 'leave',
              label: 'I notice this as an amber flag and consider whether this therapist is the right fit',
              feedback: 'This is discernment. You listened to your body, set a boundary, and when it was not honored, you took that information seriously. It does not necessarily mean you need to leave immediately, but it is worth paying attention to. One moment does not define a therapist, but a pattern does.',
            },
          ]}
          onAnswer={savePromptAnswer}
        />
      </section>

      <FeynmanCheck
        id="finding-therapist-flags-feynman"
        prompt="Explain to someone who tends to defer to authority why it is important -- and okay -- to evaluate a therapist's fit. What should they pay attention to?"
        rubric={[
          'You named the tendency to defer to authority as a pattern worth noticing.',
          'You identified specific green flags to look for.',
          'You identified specific amber flags to watch for.',
          'Your tone empowered the person to trust their own experience.',
        ]}
      />

      <div className="flex justify-center my-8">
        <BreathingDot size={48} />
      </div>

      <footer className="mt-16 pt-8 border-t border-line-soft">
        <div className="flex items-center justify-between">
          <div>
            <p className="text-sm text-ink-tertiary font-ui">Lesson 3 of 5 &middot; Finding a Therapist</p>
            <p className="text-sm text-ink-secondary font-ui mt-1">Next: The first session</p>
          </div>
          <button onClick={onComplete} className="btn btn-primary">Continue</button>
        </div>
      </footer>
    </article>
  )
}
