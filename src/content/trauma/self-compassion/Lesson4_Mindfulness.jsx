import { motion } from 'framer-motion'
import {
  FeynmanCheck,
  NervousSystemCheckin,
  Prompt,
  BreathingDot,
} from '../../../components/widgets'
import { VisualStepExplainer } from '../../../components/visuals'

/**
 * Lesson 4 -- Mindfulness
 * Neither suppressing nor over-identifying with pain.
 * Balanced awareness: "This is a moment of suffering."
 */

const SAGE = '#4F7A5A'
const AMBER = '#B89466'

export default function Lesson4_Mindfulness({
  onComplete,
  learnTerm,
  addJournalEntry,
  savePromptAnswer,
}) {
  return (
    <article className="px-6 py-12 max-w-3xl mx-auto">
      <header className="mb-8 text-center">
        <h1 className="font-ui text-ink-primary text-3xl font-bold mb-2">
          Mindfulness
        </h1>
        <p className="font-ui text-ink-secondary text-lg">
          Holding pain in awareness without drowning in it.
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
          The third component of self-compassion is mindfulness -- but not mindfulness as it is
          sometimes popularly understood. Neff is not talking about meditation apps or achieving
          inner peace. She means something very specific: the ability to hold your suffering in
          balanced awareness. Not pushing it away. Not getting completely swept up in it. Simply
          acknowledging: "This is a moment of suffering."
        </p>
        <p className="font-reading text-ink-secondary leading-relaxed mb-4">
          This balanced awareness sits between two extremes that are both harmful in their own
          way. On one side is suppression -- the attempt to push pain down, deny it, power through
          it. Many of us learned this was the only acceptable response to difficulty. "Do not dwell
          on it." "Stay positive." "Move on." Suppression does not make pain disappear. It drives
          it underground, where it continues to shape our lives from the shadows.
        </p>
        <p className="font-reading text-ink-secondary leading-relaxed">
          On the other side is over-identification -- getting so consumed by our pain that we lose
          perspective. The suffering becomes the whole story. We ruminate, spiral, and begin to
          believe that this is all there is. Over-identification is not the same as feeling deeply.
          It is getting so entangled with the feeling that we can no longer see it clearly.
          Mindfulness is the middle path: feeling the pain fully while maintaining enough perspective
          to hold it with care.
        </p>
      </section>

      <VisualStepExplainer
        title="The spectrum of awareness"
        steps={[
          {
            visual: (
              <div className="flex flex-col items-center gap-4 py-6">
                <div className="flex items-center gap-2 max-w-sm w-full">
                  {/* Suppression end */}
                  <motion.div
                    className="bg-surface rounded-calm p-2 border-2 text-center flex-1"
                    style={{ borderColor: AMBER }}
                    animate={{ opacity: [0.6, 1, 0.6] }}
                    transition={{ duration: 4, repeat: Infinity }}
                  >
                    <p className="text-[9px] font-ui font-medium" style={{ color: AMBER }}>Suppression</p>
                    <p className="text-[8px] text-ink-tertiary mt-1">"I am fine."</p>
                    <p className="text-[8px] text-ink-tertiary">"It does not bother me."</p>
                  </motion.div>

                  {/* Arrows */}
                  <div className="text-ink-tertiary text-[10px]">&larr;</div>

                  {/* Mindfulness center */}
                  <motion.div
                    className="bg-surface rounded-calm p-2 border-2 text-center flex-1"
                    style={{ borderColor: SAGE }}
                    animate={{ scale: [1, 1.04, 1] }}
                    transition={{ duration: 3, repeat: Infinity }}
                  >
                    <p className="text-[9px] font-ui font-medium" style={{ color: SAGE }}>Mindfulness</p>
                    <p className="text-[8px] text-ink-tertiary mt-1">"This hurts."</p>
                    <p className="text-[8px] text-ink-tertiary">"I can hold this."</p>
                  </motion.div>

                  {/* Arrows */}
                  <div className="text-ink-tertiary text-[10px]">&rarr;</div>

                  {/* Over-identification end */}
                  <motion.div
                    className="bg-surface rounded-calm p-2 border-2 text-center flex-1"
                    style={{ borderColor: AMBER }}
                    animate={{ opacity: [0.6, 1, 0.6] }}
                    transition={{ duration: 4, repeat: Infinity, delay: 2 }}
                  >
                    <p className="text-[9px] font-ui font-medium" style={{ color: AMBER }}>Over-identification</p>
                    <p className="text-[8px] text-ink-tertiary mt-1">"I cannot stop crying."</p>
                    <p className="text-[8px] text-ink-tertiary">"This is all there is."</p>
                  </motion.div>
                </div>
                <p className="text-xs font-ui text-ink-tertiary mt-2 text-center max-w-xs">
                  Mindfulness sits in the middle: present with pain, but not consumed by it.
                </p>
              </div>
            ),
            caption:
              'Both extremes are attempts to manage pain. Suppression pushes it away. Over-identification pulls it too close. Mindfulness holds it at a distance where you can feel it and also care for yourself.',
          },
          {
            visual: (
              <div className="flex flex-col items-center gap-3 py-4">
                <motion.div
                  className="bg-surface rounded-calm p-4 border-2 text-center max-w-xs"
                  style={{ borderColor: SAGE }}
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ duration: 1 }}
                >
                  <p className="text-sm font-ui font-medium text-ink-primary mb-3">
                    The mindful acknowledgment
                  </p>
                  <p className="text-xs text-ink-secondary italic leading-relaxed">
                    "This is a moment of suffering."
                  </p>
                  <div className="w-12 h-px mx-auto my-3" style={{ backgroundColor: SAGE }} />
                  <p className="text-[10px] text-ink-tertiary leading-relaxed">
                    This simple phrase does three things: it names the experience (suffering),
                    it locates it in time (a moment), and it makes it observable (this is).
                  </p>
                </motion.div>
              </div>
            ),
            caption:
              'Neff offers this phrase as a starting point. It is not a mantra or a magic formula. It is a way of stepping back just enough to see what is happening, without leaving yourself.',
          },
          {
            visual: (
              <div className="flex flex-col items-center gap-3 py-4">
                <div className="space-y-2 max-w-xs">
                  {[
                    { sign: 'You cannot name what you are feeling', direction: 'Leaning toward suppression' },
                    { sign: 'You have been replaying the same thought for hours', direction: 'Leaning toward over-identification' },
                    { sign: 'You feel the pain and can also notice it', direction: 'In the mindful middle' },
                    { sign: 'You catch yourself saying "I should not feel this"', direction: 'Leaning toward suppression' },
                    { sign: 'You feel like the feeling will never end', direction: 'Leaning toward over-identification' },
                  ].map((item, i) => (
                    <motion.div
                      key={i}
                      className="flex items-start gap-3 bg-surface rounded-calm px-3 py-2 border border-line-soft"
                      initial={{ opacity: 0, y: 4 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: i * 0.1 }}
                    >
                      <div
                        className="w-2 h-2 rounded-full flex-shrink-0 mt-1"
                        style={{
                          backgroundColor: item.direction.includes('mindful') ? SAGE : AMBER,
                        }}
                      />
                      <div>
                        <p className="text-[10px] font-ui text-ink-secondary">{item.sign}</p>
                        <p className="text-[9px] font-ui mt-0.5" style={{
                          color: item.direction.includes('mindful') ? SAGE : AMBER,
                        }}>
                          {item.direction}
                        </p>
                      </div>
                    </motion.div>
                  ))}
                </div>
              </div>
            ),
            caption:
              'These are gentle signs, not diagnoses. If you notice yourself at either extreme, that noticing itself is a moment of mindfulness. You are already coming back to the middle by seeing where you are.',
          },
        ]}
      />

      <section className="my-8 max-w-reading mx-auto">
        <p className="font-reading text-ink-secondary leading-relaxed">
          For trauma survivors, the mindfulness component requires particular care. Trauma can make
          it unsafe to turn toward inner experience -- there may be pain stored in the body that
          the nervous system is protecting you from for good reason. Mindfulness in this context is
          not about forcing yourself to feel everything. It is about widening the window of what
          you can observe without being overwhelmed. Even the smallest moment of balanced awareness
          -- "I notice I am anxious right now" -- is the practice. It does not need to be deep or
          prolonged to count.
        </p>
      </section>

      {/* ---- PROMPT ---- */}
      <section className="my-10">
        <Prompt
          id="mindful-acknowledgment-practice"
          question='Try the mindful acknowledgment phrase now. Think of something mildly difficult you are carrying today -- not the hardest thing, something manageable. Then write: "This is a moment of suffering" followed by whatever comes next. What do you notice when you name it this way?'
          onSave={savePromptAnswer}
        />
      </section>

      <FeynmanCheck
        id="mindfulness-self-compassion-feynman"
        prompt="Explain the difference between suppression, over-identification, and mindfulness. Why does Neff say mindfulness is necessary for self-compassion? Use an example."
        rubric={[
          'You clearly described all three: suppression, over-identification, mindfulness.',
          'You explained why mindfulness is the balanced middle.',
          'You used a concrete example to illustrate the difference.',
          'You noted that mindfulness does not mean forcing yourself to feel everything at once.',
        ]}
      />

      <div className="flex justify-center my-8">
        <BreathingDot size={48} />
      </div>

      <footer className="mt-16 pt-8 border-t border-line-soft">
        <div className="flex items-center justify-between">
          <div>
            <p className="text-sm text-ink-tertiary font-ui">Lesson 4 of 5 &middot; Self-Compassion</p>
            <p className="text-sm text-ink-secondary font-ui mt-1">Next: The self-compassion break</p>
          </div>
          <button onClick={onComplete} className="btn btn-primary">Continue</button>
        </div>
      </footer>
    </article>
  )
}
