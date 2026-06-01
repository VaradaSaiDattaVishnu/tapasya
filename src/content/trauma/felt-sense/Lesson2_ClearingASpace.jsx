import { motion } from 'framer-motion'
import {
  FeynmanCheck,
  NervousSystemCheckin,
  Prompt,
  BreathingDot,
} from '../../../components/widgets'
import { VisualStepExplainer } from '../../../components/visuals'

/**
 * Lesson 2 -- Clearing a Space
 * Focusing Step 1: mentally setting aside issues one at a time.
 * Not solving, not ignoring -- just "placing beside you."
 */

const SAGE = '#4F7A5A'
const AMBER = '#B89466'

export default function Lesson2_ClearingASpace({
  onComplete,
  learnTerm,
  addJournalEntry,
  savePromptAnswer,
}) {
  return (
    <article className="px-6 py-12 max-w-3xl mx-auto">
      <header className="mb-8 text-center">
        <h1 className="font-ui text-ink-primary text-3xl font-bold mb-2">
          Clearing a Space
        </h1>
        <p className="font-ui text-ink-secondary text-lg">
          Setting things down, not pushing them away.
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
          Before you can attend to a felt sense, you need a little inner space. Most of us walk
          around carrying everything at once -- every worry, every unfinished conversation, every
          low-grade anxiety -- layered on top of each other like a stack of heavy books. Gendlin
          called the first step of Focusing "clearing a space," and it is one of the most
          surprisingly powerful things you can do for yourself.
        </p>
        <p className="font-reading text-ink-secondary leading-relaxed mb-4">
          Clearing a space is not solving your problems. It is not ignoring them. It is the act of
          mentally acknowledging each thing you are carrying and gently setting it beside you --
          not far away, just beside you -- so you can sit in the cleared space for a moment. Think
          of it like clearing a table so you can see the surface. The things are still in the room.
          You are just not holding them all at the same time.
        </p>
        <p className="font-reading text-ink-secondary leading-relaxed">
          For people who have experienced trauma, clearing a space requires particular gentleness.
          Some things may feel impossible to set down. That is information, not failure. If
          something will not be placed aside, you do not force it. You simply notice: "This one
          does not want to move right now." That noticing is itself a form of clearing -- you are
          distinguishing this weight from the others instead of carrying them as one undifferentiated
          mass.
        </p>
      </section>

      <VisualStepExplainer
        title="How clearing works"
        steps={[
          {
            visual: (
              <div className="flex flex-col items-center gap-4 py-4">
                <div className="flex gap-6 items-end">
                  {/* Before: stacked */}
                  <div className="flex flex-col items-center gap-1">
                    <p className="text-[9px] font-ui text-ink-tertiary mb-1">Before</p>
                    {['Work', 'Health', 'Relationship', 'Money', 'Family'].map((item, i) => (
                      <motion.div
                        key={i}
                        className="w-20 h-5 rounded-sm border flex items-center justify-center"
                        style={{ borderColor: AMBER, backgroundColor: `${AMBER}10` }}
                        initial={{ y: -4 * i }}
                        animate={{ y: 0 }}
                        transition={{ delay: i * 0.05 }}
                      >
                        <span className="text-[8px] font-ui" style={{ color: AMBER }}>{item}</span>
                      </motion.div>
                    ))}
                    <p className="text-[8px] text-ink-tertiary mt-1">Everything at once</p>
                  </div>

                  <motion.div
                    className="text-ink-tertiary text-lg mb-8"
                    animate={{ x: [0, 4, 0] }}
                    transition={{ duration: 2, repeat: Infinity }}
                  >
                    &rarr;
                  </motion.div>

                  {/* After: placed beside */}
                  <div className="flex flex-col items-center gap-1">
                    <p className="text-[9px] font-ui text-ink-tertiary mb-1">After</p>
                    <motion.div
                      className="w-20 h-12 rounded-sm border-2 flex items-center justify-center mb-1"
                      style={{ borderColor: SAGE }}
                      animate={{ scale: [1, 1.03, 1] }}
                      transition={{ duration: 3, repeat: Infinity }}
                    >
                      <span className="text-[9px] font-ui" style={{ color: SAGE }}>You</span>
                    </motion.div>
                    <div className="flex gap-1 flex-wrap justify-center max-w-[100px]">
                      {['W', 'H', 'R', 'M', 'F'].map((item, i) => (
                        <div
                          key={i}
                          className="w-4 h-4 rounded-sm border flex items-center justify-center opacity-50"
                          style={{ borderColor: AMBER }}
                        >
                          <span className="text-[6px]" style={{ color: AMBER }}>{item}</span>
                        </div>
                      ))}
                    </div>
                    <p className="text-[8px] text-ink-tertiary mt-1">Set beside, not gone</p>
                  </div>
                </div>
              </div>
            ),
            caption:
              'Clearing a space does not make your problems disappear. It separates you from them just enough that you can breathe. The issues are still there, still acknowledged, but you are no longer buried under them.',
          },
          {
            visual: (
              <div className="flex flex-col items-center gap-3 py-4">
                <div className="space-y-2 max-w-xs">
                  {[
                    { step: 'Ask', desc: '"What is between me and feeling fine right now?"' },
                    { step: 'Notice', desc: 'Something comes -- a worry, a feeling, a situation' },
                    { step: 'Acknowledge', desc: '"Yes, that is there."' },
                    { step: 'Place beside', desc: 'Imagine setting it gently beside you' },
                    { step: 'Ask again', desc: '"What else is between me and feeling fine?"' },
                    { step: 'Repeat', desc: 'Until something like spaciousness appears' },
                  ].map((item, i) => (
                    <motion.div
                      key={i}
                      className="flex items-center gap-3 bg-surface rounded-calm px-3 py-2 border border-line-soft"
                      initial={{ opacity: 0, x: -8 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: i * 0.12 }}
                    >
                      <div
                        className="w-6 h-6 rounded-full flex items-center justify-center text-white text-[10px] font-ui flex-shrink-0"
                        style={{ backgroundColor: SAGE }}
                      >
                        {i + 1}
                      </div>
                      <div>
                        <p className="text-xs font-ui font-medium text-ink-primary">{item.step}</p>
                        <p className="text-[10px] text-ink-tertiary">{item.desc}</p>
                      </div>
                    </motion.div>
                  ))}
                </div>
              </div>
            ),
            caption:
              'The key question is: "What is between me and feeling fine right now?" You are not asking "What is wrong with my life?" You are asking what stands between you and okayness in this moment. The distinction matters.',
          },
        ]}
      />

      <section className="my-8 max-w-reading mx-auto">
        <p className="font-reading text-ink-secondary leading-relaxed mb-4">
          Many people find that clearing a space is healing all on its own, even before the rest of
          Focusing begins. Just the act of separating yourself from your burdens -- even for a
          moment -- can bring unexpected relief. You may discover that the weight you have been
          carrying is not one enormous thing but many smaller things tangled together. Once they are
          laid out beside you, each one becomes more manageable.
        </p>
        <p className="font-reading text-ink-secondary leading-relaxed">
          A note on the phrase "feeling fine": Gendlin used this phrase not to mean "happy" or
          "problem-free." He meant something closer to "fundamentally okay." The question is not
          asking you to imagine perfection. It is asking: underneath all of this, is there a place
          in you that is okay? For many people, finding that place -- even briefly -- is a
          revelation.
        </p>
      </section>

      {/* ---- GUIDED PRACTICE WITH BREATHING DOT ---- */}
      <section className="my-10 max-w-reading mx-auto">
        <div className="bg-surface rounded-gentle border border-line-soft p-6">
          <h3 className="font-ui text-ink-primary text-lg font-medium mb-4 text-center">
            A gentle clearing
          </h3>
          <p className="font-reading text-ink-secondary leading-relaxed mb-4 text-sm">
            If it feels right, take a moment with the breathing dot below. As you breathe, silently
            ask yourself: "What is between me and feeling fine right now?" Let whatever comes up
            just be noticed. You do not need to write it down or solve it. Simply acknowledge it
            and imagine placing it gently beside you.
          </p>
          <div className="flex justify-center my-6">
            <BreathingDot size={64} />
          </div>
          <p className="font-reading text-ink-tertiary text-xs text-center">
            Take as long as you need. There is no timer.
          </p>
        </div>
      </section>

      {/* ---- PROMPT ---- */}
      <section className="my-10">
        <Prompt
          id="clearing-a-space-prompt"
          question='After sitting with the question "What is between me and feeling fine right now?" -- what came up? You do not need to go into detail. Even a single word or phrase for each thing is enough. And if nothing came up, that is also perfectly fine to write about.'
          onSave={savePromptAnswer}
        />
      </section>

      <FeynmanCheck
        id="clearing-a-space-feynman"
        prompt="Explain clearing a space to someone who has never tried it. What is the difference between clearing a space and suppressing or solving your problems? Why might this practice be especially gentle for someone carrying a lot?"
        rubric={[
          'You described clearing a space as setting things beside you, not pushing them away.',
          'You distinguished it from suppression and from problem-solving.',
          'You mentioned the key question: "What is between me and feeling fine?"',
          'You acknowledged that some things may not want to be set down, and that is okay.',
        ]}
      />

      <div className="flex justify-center my-8">
        <BreathingDot size={48} />
      </div>

      <footer className="mt-16 pt-8 border-t border-line-soft">
        <div className="flex items-center justify-between">
          <div>
            <p className="text-sm text-ink-tertiary font-ui">Lesson 2 of 5 &middot; Felt Sense</p>
            <p className="text-sm text-ink-secondary font-ui mt-1">Next: Handle and resonance</p>
          </div>
          <button onClick={onComplete} className="btn btn-primary">Continue</button>
        </div>
      </footer>
    </article>
  )
}
