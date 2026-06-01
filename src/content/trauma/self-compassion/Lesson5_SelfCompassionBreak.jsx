import { motion } from 'framer-motion'
import {
  FeynmanCheck,
  ReflectionJournal,
  NervousSystemCheckin,
  BreathingDot,
} from '../../../components/widgets'
import { VisualStepExplainer } from '../../../components/visuals'

/**
 * Lesson 5 -- The Self-Compassion Break
 * Neff's guided practice combining all three components.
 * "This is a moment of suffering" + "Suffering is part of life" + "May I be kind to myself"
 */

const SAGE = '#4F7A5A'

export default function Lesson5_SelfCompassionBreak({
  onComplete,
  learnTerm,
  addJournalEntry,
  savePromptAnswer,
}) {
  return (
    <article className="px-6 py-12 max-w-3xl mx-auto">
      <header className="mb-8 text-center">
        <h1 className="font-ui text-ink-primary text-3xl font-bold mb-2">
          The Self-Compassion Break
        </h1>
        <p className="font-ui text-ink-secondary text-lg">
          Three phrases. Three components. A practice you can carry anywhere.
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
          Everything you have learned in this module comes together in a single practice that Neff
          calls the Self-Compassion Break. It is deceptively simple -- three phrases, spoken
          silently or aloud, that activate all three components of self-compassion. You can use it
          anywhere: in a meeting where you feel overwhelmed, in bed at 3 a.m. when the thoughts
          will not stop, in the car after a difficult conversation.
        </p>
        <p className="font-reading text-ink-secondary leading-relaxed">
          The power of this practice is not in the specific words. It is in the sequence. Each
          phrase addresses one of the three components, and together they create a complete
          response to suffering that is neither dismissive nor overwhelming. You are not fixing
          anything. You are not solving anything. You are simply meeting yourself where you are,
          with warmth.
        </p>
      </section>

      <VisualStepExplainer
        title="The three phrases"
        steps={[
          {
            visual: (
              <div className="flex flex-col items-center gap-4 py-6">
                <motion.div
                  className="bg-surface rounded-calm p-5 border-2 text-center max-w-xs"
                  style={{ borderColor: SAGE }}
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.8 }}
                >
                  <p className="text-[10px] font-ui uppercase tracking-wider mb-2" style={{ color: SAGE }}>
                    Mindfulness
                  </p>
                  <p className="text-base font-reading text-ink-primary italic leading-relaxed">
                    "This is a moment of suffering."
                  </p>
                  <div className="w-8 h-px mx-auto my-3" style={{ backgroundColor: SAGE }} />
                  <p className="text-[10px] text-ink-tertiary leading-relaxed">
                    You name what is happening. You do not explain it, justify it, or minimize it.
                    You simply acknowledge: this hurts.
                  </p>
                </motion.div>
              </div>
            ),
            caption:
              'The first phrase activates mindfulness. By saying "This is a moment of suffering," you step into balanced awareness. You are not suppressing the pain or drowning in it. You are seeing it clearly.',
          },
          {
            visual: (
              <div className="flex flex-col items-center gap-4 py-6">
                <motion.div
                  className="bg-surface rounded-calm p-5 border-2 text-center max-w-xs"
                  style={{ borderColor: SAGE }}
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.8 }}
                >
                  <p className="text-[10px] font-ui uppercase tracking-wider mb-2" style={{ color: SAGE }}>
                    Common humanity
                  </p>
                  <p className="text-base font-reading text-ink-primary italic leading-relaxed">
                    "Suffering is a part of life."
                  </p>
                  <div className="w-8 h-px mx-auto my-3" style={{ backgroundColor: SAGE }} />
                  <p className="text-[10px] text-ink-tertiary leading-relaxed">
                    You connect your experience to the universal. Every person who has ever lived
                    has known moments like this. You are not alone in your pain.
                  </p>
                </motion.div>
              </div>
            ),
            caption:
              'The second phrase dissolves isolation. You may also use variations: "Other people feel this way too." "I am not alone in this." The key is reconnecting with the shared nature of suffering.',
          },
          {
            visual: (
              <div className="flex flex-col items-center gap-4 py-6">
                <motion.div
                  className="bg-surface rounded-calm p-5 border-2 text-center max-w-xs"
                  style={{ borderColor: SAGE }}
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.8 }}
                >
                  <p className="text-[10px] font-ui uppercase tracking-wider mb-2" style={{ color: SAGE }}>
                    Self-kindness
                  </p>
                  <p className="text-base font-reading text-ink-primary italic leading-relaxed">
                    "May I be kind to myself."
                  </p>
                  <div className="w-8 h-px mx-auto my-3" style={{ backgroundColor: SAGE }} />
                  <p className="text-[10px] text-ink-tertiary leading-relaxed">
                    You offer yourself warmth. You may place a hand on your heart or your chest.
                    You may also say: "May I give myself the compassion I need."
                  </p>
                </motion.div>
              </div>
            ),
            caption:
              'The third phrase is the direct offering of kindness. Neff often suggests placing a hand on your heart as you say it. The physical touch activates the caregiving system and can make the words feel more real in the body.',
          },
        ]}
      />

      {/* ---- GUIDED PRACTICE ---- */}
      <section className="my-10 max-w-reading mx-auto">
        <div className="bg-surface rounded-gentle border border-line-soft p-6">
          <h3 className="font-ui text-ink-primary text-lg font-medium mb-4 text-center">
            Guided practice
          </h3>
          <p className="font-reading text-ink-secondary leading-relaxed mb-4 text-sm">
            If it feels right, try this now. There is no pressure. You can simply read through it
            instead of practicing. Both are valid.
          </p>

          <div className="space-y-4 mb-6">
            <div className="flex items-start gap-3">
              <div
                className="w-6 h-6 rounded-full flex items-center justify-center text-white text-[10px] font-ui flex-shrink-0 mt-0.5"
                style={{ backgroundColor: SAGE }}
              >
                1
              </div>
              <p className="font-reading text-ink-secondary text-sm leading-relaxed">
                Bring to mind something in your life that is causing you stress or difficulty right
                now. Not the hardest thing -- something manageable. Let yourself feel the discomfort
                of it in your body.
              </p>
            </div>

            <div className="flex items-start gap-3">
              <div
                className="w-6 h-6 rounded-full flex items-center justify-center text-white text-[10px] font-ui flex-shrink-0 mt-0.5"
                style={{ backgroundColor: SAGE }}
              >
                2
              </div>
              <div>
                <p className="font-reading text-ink-secondary text-sm leading-relaxed mb-2">
                  Say to yourself, silently or aloud:
                </p>
                <p className="font-reading text-ink-primary text-sm italic">
                  "This is a moment of suffering."
                </p>
                <p className="font-reading text-ink-tertiary text-xs mt-1">
                  Pause. Let it land.
                </p>
              </div>
            </div>

            <div className="flex items-start gap-3">
              <div
                className="w-6 h-6 rounded-full flex items-center justify-center text-white text-[10px] font-ui flex-shrink-0 mt-0.5"
                style={{ backgroundColor: SAGE }}
              >
                3
              </div>
              <div>
                <p className="font-reading text-ink-secondary text-sm leading-relaxed mb-2">
                  Now say:
                </p>
                <p className="font-reading text-ink-primary text-sm italic">
                  "Suffering is a part of life."
                </p>
                <p className="font-reading text-ink-tertiary text-xs mt-1">
                  Feel the connection to others who know this kind of pain.
                </p>
              </div>
            </div>

            <div className="flex items-start gap-3">
              <div
                className="w-6 h-6 rounded-full flex items-center justify-center text-white text-[10px] font-ui flex-shrink-0 mt-0.5"
                style={{ backgroundColor: SAGE }}
              >
                4
              </div>
              <div>
                <p className="font-reading text-ink-secondary text-sm leading-relaxed mb-2">
                  Place a hand on your heart if that feels comfortable. Say:
                </p>
                <p className="font-reading text-ink-primary text-sm italic">
                  "May I be kind to myself."
                </p>
                <p className="font-reading text-ink-tertiary text-xs mt-1">
                  Let the warmth arrive -- or not. Both are fine.
                </p>
              </div>
            </div>
          </div>

          <div className="flex justify-center">
            <BreathingDot size={64} />
          </div>

          <p className="font-reading text-ink-tertiary text-xs text-center mt-4">
            Breathe with the dot for a moment. Let whatever came up settle.
          </p>
        </div>
      </section>

      <section className="my-8 max-w-reading mx-auto">
        <p className="font-reading text-ink-secondary leading-relaxed mb-4">
          A few things to know about this practice. First, it may not feel comforting at first. For
          many people, the first experience of the self-compassion break brings up grief, tears, or
          resistance rather than warmth. This is normal. Your system may be encountering kindness
          for the first time in a while, and it needs time to learn that this is safe.
        </p>
        <p className="font-reading text-ink-secondary leading-relaxed mb-4">
          Second, you can customize the phrases. Neff encourages people to find words that resonate
          for them personally. "This is really hard right now" instead of "This is a moment of
          suffering." "Everyone struggles" instead of "Suffering is part of life." "I deserve
          kindness" instead of "May I be kind to myself." The words matter less than the intention
          behind them.
        </p>
        <p className="font-reading text-ink-secondary leading-relaxed">
          Third, this practice works precisely because it is small. It does not ask you to
          transform your relationship with yourself overnight. It asks you to say three sentences.
          That is enough. You can build from there, or you can stay with just this. There is no
          wrong pace.
        </p>
      </section>

      <FeynmanCheck
        id="self-compassion-break-feynman"
        prompt="Walk someone through the Self-Compassion Break step by step. Explain which component each phrase activates, and why the sequence matters."
        rubric={[
          'You presented all three phrases in order.',
          'You connected each phrase to its component: mindfulness, common humanity, self-kindness.',
          'You explained why the sequence creates a complete response to suffering.',
          'You mentioned that the words can be personalized.',
        ]}
      />

      <section className="my-10">
        <ReflectionJournal
          prompt="How did the self-compassion break feel for you? If you tried it, what did you notice in your body? If you read through it without practicing, what came up? Whatever your experience, it is welcome here."
          lessonId="trauma.self-compassion.self-compassion-break"
          onSave={addJournalEntry}
        />
      </section>

      <div className="flex justify-center my-8">
        <BreathingDot size={48} />
      </div>

      <footer className="mt-16 pt-8 border-t border-line-soft">
        <div className="flex items-center justify-between">
          <div>
            <p className="text-sm text-ink-tertiary font-ui">Lesson 5 of 5 &middot; Self-Compassion</p>
            <p className="text-sm text-ink-secondary font-ui mt-1">Module complete</p>
          </div>
          <button onClick={onComplete} className="btn btn-primary">Complete module</button>
        </div>
      </footer>
    </article>
  )
}
