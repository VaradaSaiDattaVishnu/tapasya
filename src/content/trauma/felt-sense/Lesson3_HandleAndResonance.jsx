import { motion } from 'framer-motion'
import {
  FeynmanCheck,
  NervousSystemCheckin,
  BreathingDot,
} from '../../../components/widgets'
import { VisualStepExplainer, InteractiveQuiz } from '../../../components/visuals'

/**
 * Lesson 3 -- Handle and Resonance
 * Finding a word, phrase, or image that fits the felt sense.
 * The "handle" and checking back: does this word fit?
 */

const SAGE = '#4F7A5A'
const AMBER = '#B89466'

export default function Lesson3_HandleAndResonance({
  onComplete,
  learnTerm,
  addJournalEntry,
  savePromptAnswer,
}) {
  return (
    <article className="px-6 py-12 max-w-3xl mx-auto">
      <header className="mb-8 text-center">
        <h1 className="font-ui text-ink-primary text-3xl font-bold mb-2">
          Handle and Resonance
        </h1>
        <p className="font-ui text-ink-secondary text-lg">
          Finding the word that fits what the body already knows.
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
          Once you have a felt sense -- that vague, bodily knowing of a situation -- the next step
          in Focusing is to find what Gendlin called a "handle." A handle is a word, phrase, or
          image that captures the quality of the felt sense. It is not a label you apply from the
          outside. It is something that emerges from the inside, from the felt sense itself.
        </p>
        <p className="font-reading text-ink-secondary leading-relaxed mb-4">
          Finding a handle is like reaching for the right word when it is on the tip of your tongue.
          You know the feeling -- you can sense the shape of the word, its weight, its color almost,
          even before it arrives. Sometimes the handle is a single word: "heavy," "stuck," "tangled."
          Sometimes it is a phrase: "a wall between me and everything." Sometimes it is an image: a
          knotted rope, a closed door, a small animal hiding. The form does not matter. What matters
          is the fit.
        </p>
        <p className="font-reading text-ink-secondary leading-relaxed">
          And how do you know if it fits? This is where resonance comes in. You take the handle you
          have found and you hold it up against the felt sense, gently, and ask: "Does this fit?"
          When it does, something happens in the body. Gendlin called it a "felt shift" -- a small
          release, a sense of rightness, sometimes a subtle relaxation. The body says "yes." If the
          handle does not fit, the body stays still, or tightens, or simply says nothing. Then you
          try another word and check again.
        </p>
      </section>

      <VisualStepExplainer
        title="Finding the handle"
        steps={[
          {
            visual: (
              <div className="flex flex-col items-center gap-4 py-4">
                <div className="flex items-center gap-4">
                  {/* Felt sense */}
                  <motion.div
                    className="w-24 h-24 rounded-full border-2 flex items-center justify-center"
                    style={{ borderColor: SAGE, backgroundColor: `${SAGE}08` }}
                    animate={{ scale: [1, 1.04, 1] }}
                    transition={{ duration: 4, repeat: Infinity }}
                  >
                    <span className="text-[9px] font-ui text-center px-2" style={{ color: SAGE }}>
                      Felt sense<br />(vague, whole)
                    </span>
                  </motion.div>

                  {/* Arrow */}
                  <motion.div
                    className="flex flex-col items-center gap-1"
                    animate={{ x: [0, 3, 0] }}
                    transition={{ duration: 2, repeat: Infinity }}
                  >
                    <span className="text-ink-tertiary">&rarr;</span>
                    <span className="text-[8px] text-ink-tertiary">reach for...</span>
                  </motion.div>

                  {/* Handle */}
                  <div className="flex flex-col items-center gap-2">
                    {['heavy?', 'stuck?', 'tight?'].map((word, i) => (
                      <motion.div
                        key={i}
                        className="px-3 py-1 rounded-calm border text-center"
                        style={{
                          borderColor: i === 1 ? SAGE : `${AMBER}60`,
                          backgroundColor: i === 1 ? `${SAGE}15` : 'transparent',
                        }}
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        transition={{ delay: i * 0.3 }}
                      >
                        <span
                          className="text-[10px] font-ui italic"
                          style={{ color: i === 1 ? SAGE : AMBER }}
                        >
                          {word}
                        </span>
                      </motion.div>
                    ))}
                  </div>
                </div>
                <p className="text-xs font-ui text-ink-tertiary mt-2 text-center max-w-xs">
                  You try different words until one resonates with the felt sense.
                </p>
              </div>
            ),
            caption:
              'The handle is not something you choose intellectually. It is something you try on, like clothes, checking each one against the felt sense until the body says: "That one. That is what this is."',
          },
          {
            visual: (
              <div className="flex flex-col items-center gap-4 py-4">
                <div className="space-y-3 max-w-xs">
                  <div className="bg-surface rounded-calm p-3 border border-line-soft">
                    <p className="text-[10px] font-ui font-medium text-ink-primary mb-2">
                      The resonance check
                    </p>
                    <div className="space-y-2">
                      {[
                        { step: 'Hold the word up to the felt sense', instruction: '"Is this right?"' },
                        { step: 'Wait for the body to respond', instruction: 'Do not think -- listen' },
                        { step: 'If yes: a small release, a rightness', instruction: 'The body softens or opens' },
                        { step: 'If no: stillness, nothing, or tightening', instruction: 'Try another word' },
                      ].map((item, i) => (
                        <motion.div
                          key={i}
                          className="flex items-start gap-2"
                          initial={{ opacity: 0 }}
                          animate={{ opacity: 1 }}
                          transition={{ delay: i * 0.15 }}
                        >
                          <div
                            className="w-4 h-4 rounded-full flex items-center justify-center text-white text-[8px] font-ui flex-shrink-0 mt-0.5"
                            style={{ backgroundColor: SAGE }}
                          >
                            {i + 1}
                          </div>
                          <div>
                            <p className="text-[10px] font-ui text-ink-secondary">{item.step}</p>
                            <p className="text-[9px] text-ink-tertiary italic">{item.instruction}</p>
                          </div>
                        </motion.div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            ),
            caption:
              'Resonance is the body\'s way of confirming. It is subtle -- sometimes just a tiny "mm" of recognition. But it is unmistakable once you learn to notice it. The body knows when it has been heard.',
          },
          {
            visual: (
              <div className="flex flex-col items-center gap-3 py-4">
                <div className="space-y-2 max-w-xs">
                  {[
                    { type: 'Word', example: '"Heavy," "tight," "wobbly," "raw"' },
                    { type: 'Phrase', example: '"A wall between me and the world"' },
                    { type: 'Image', example: 'A knotted rope, a closed fist, fog' },
                    { type: 'Gesture', example: 'A pressing-down motion, a guarding' },
                    { type: 'Sound', example: 'A hum, a buzzing, a whisper' },
                  ].map((item, i) => (
                    <motion.div
                      key={i}
                      className="flex items-center gap-3 bg-surface rounded-calm px-3 py-2 border border-line-soft"
                      initial={{ opacity: 0, y: 4 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: i * 0.1 }}
                    >
                      <div className="w-2 h-2 rounded-full flex-shrink-0" style={{ backgroundColor: SAGE }} />
                      <div>
                        <p className="text-xs font-ui font-medium text-ink-primary">{item.type}</p>
                        <p className="text-[10px] text-ink-tertiary">{item.example}</p>
                      </div>
                    </motion.div>
                  ))}
                </div>
              </div>
            ),
            caption:
              'Handles can take many forms. Some people are verbal and find words easily. Others find images, gestures, or even sounds. There is no right way. Whatever captures the quality of the felt sense is the right handle for you.',
          },
        ]}
      />

      <section className="my-8 max-w-reading mx-auto">
        <p className="font-reading text-ink-secondary leading-relaxed">
          For trauma survivors, this process of finding a handle can be deeply validating. Many of
          us have had experiences that we could never adequately describe -- moments where words
          failed entirely. The Focusing approach does not demand that you find the perfect
          description. It invites you to find a good-enough one, then check it against your body's
          knowing. If the word "heavy" does not quite capture it, but "crushed" does, that
          specificity is not just semantic -- it is the body being heard more precisely. And each
          time the body is heard more precisely, something opens.
        </p>
      </section>

      <InteractiveQuiz
        questions={[
          {
            prompt: 'A "handle" in Focusing is:',
            options: [
              { id: 'label', label: 'A clinical label applied from outside', correct: false },
              { id: 'fits', label: 'A word, phrase, or image that captures the quality of a felt sense', correct: true },
              { id: 'solution', label: 'A solution to the problem you are feeling', correct: false },
            ],
          },
          {
            prompt: 'How do you know if a handle fits?',
            options: [
              { id: 'think', label: 'You think about it logically and decide it is correct', correct: false },
              { id: 'body', label: 'The body responds with a small release or sense of rightness', correct: true },
              { id: 'someone', label: 'Someone else confirms it for you', correct: false },
            ],
          },
        ]}
      />

      <FeynmanCheck
        id="handle-resonance-feynman"
        prompt="Explain the handle-and-resonance process to someone learning Focusing for the first time. How do you find a handle? How do you check if it fits? What does resonance feel like?"
        rubric={[
          'You described a handle as a word, phrase, or image that emerges from the felt sense.',
          'You explained the resonance check: holding the word against the felt sense.',
          'You described what resonance feels like in the body (release, rightness, opening).',
          'You noted that handles can take many forms, not just words.',
        ]}
      />

      <div className="flex justify-center my-8">
        <BreathingDot size={48} />
      </div>

      <footer className="mt-16 pt-8 border-t border-line-soft">
        <div className="flex items-center justify-between">
          <div>
            <p className="text-sm text-ink-tertiary font-ui">Lesson 3 of 5 &middot; Felt Sense</p>
            <p className="text-sm text-ink-secondary font-ui mt-1">Next: Asking</p>
          </div>
          <button onClick={onComplete} className="btn btn-primary">Continue</button>
        </div>
      </footer>
    </article>
  )
}
