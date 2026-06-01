import { motion } from 'framer-motion'
import {
  FeynmanCheck,
  NervousSystemCheckin,
  BreathingDot,
} from '../../../components/widgets'
import { VisualStepExplainer, InteractiveQuiz } from '../../../components/visuals'

/**
 * Lesson 1 -- What Is Felt Sense?
 * Gendlin's discovery: the body knows before the mind.
 * Felt sense = vague, holistic bodily awareness of a situation.
 */

const SAGE = '#4F7A5A'
const AMBER = '#B89466'

export default function Lesson1_WhatIsFeltSense({
  onComplete,
  learnTerm,
  addJournalEntry,
  savePromptAnswer,
}) {
  return (
    <article className="px-6 py-12 max-w-3xl mx-auto">
      <header className="mb-8 text-center">
        <h1 className="font-ui text-ink-primary text-3xl font-bold mb-2">
          What Is Felt Sense?
        </h1>
        <p className="font-ui text-ink-secondary text-lg">
          The body knows before the mind has words.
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
          In the 1960s, psychologist Eugene Gendlin made a discovery that changed how we understand
          the relationship between body and mind. He studied what made therapy successful -- not
          which theory the therapist used, but what the clients who actually changed were doing
          differently. What he found surprised everyone: the clients who improved were the ones who,
          at some point during their sessions, slowed down and attended to a vague, hard-to-describe
          bodily sensation. They were not analyzing. They were not narrating. They were listening to
          something inside that did not have words yet.
        </p>
        <p className="font-reading text-ink-secondary leading-relaxed mb-4">
          Gendlin called this the "felt sense." It is not an emotion -- it is broader than any
          single emotion. It is not a physical sensation like pain or hunger -- it is more complex
          than that. The felt sense is the body's holistic, implicit knowing of an entire situation.
          It is the "whole feel" of something. When you walk into a room and something feels "off"
          but you cannot say why, that is felt sense. When you are trying to make a decision and
          your body has an opinion before your mind does, that is felt sense.
        </p>
        <p className="font-reading text-ink-secondary leading-relaxed">
          For many of us -- especially those who learned to disconnect from the body as a survival
          strategy -- the felt sense can be faint at first. That is perfectly normal. It is not
          something you need to force. It is something you learn to notice, gradually, the way
          you might learn to hear a quiet instrument in an orchestra.
        </p>
      </section>

      <VisualStepExplainer
        title="Where felt sense lives"
        steps={[
          {
            visual: (
              <div className="flex flex-col items-center gap-4 py-6">
                <div className="flex items-center gap-2 max-w-sm w-full">
                  <motion.div
                    className="bg-surface rounded-calm p-3 border border-line-soft text-center flex-1"
                    animate={{ opacity: [0.5, 0.8, 0.5] }}
                    transition={{ duration: 4, repeat: Infinity }}
                  >
                    <p className="text-[10px] font-ui font-medium text-ink-primary">Thinking</p>
                    <p className="text-[8px] text-ink-tertiary mt-1">Words, logic, analysis</p>
                    <p className="text-[8px] text-ink-tertiary">"I think because..."</p>
                  </motion.div>

                  <div className="text-ink-tertiary text-[10px]">&larr;</div>

                  <motion.div
                    className="bg-surface rounded-calm p-3 border-2 text-center flex-1"
                    style={{ borderColor: SAGE }}
                    animate={{ scale: [1, 1.03, 1] }}
                    transition={{ duration: 3, repeat: Infinity }}
                  >
                    <p className="text-[10px] font-ui font-medium" style={{ color: SAGE }}>Felt sense</p>
                    <p className="text-[8px] text-ink-tertiary mt-1">Vague, holistic, bodily</p>
                    <p className="text-[8px] text-ink-tertiary">"Something about this..."</p>
                  </motion.div>

                  <div className="text-ink-tertiary text-[10px]">&rarr;</div>

                  <motion.div
                    className="bg-surface rounded-calm p-3 border border-line-soft text-center flex-1"
                    animate={{ opacity: [0.5, 0.8, 0.5] }}
                    transition={{ duration: 4, repeat: Infinity, delay: 2 }}
                  >
                    <p className="text-[10px] font-ui font-medium text-ink-primary">Raw sensation</p>
                    <p className="text-[8px] text-ink-tertiary mt-1">Pain, heat, pressure</p>
                    <p className="text-[8px] text-ink-tertiary">"My stomach hurts"</p>
                  </motion.div>
                </div>
                <p className="text-xs font-ui text-ink-tertiary mt-2 text-center max-w-xs">
                  Felt sense lives between pure thought and pure sensation.
                </p>
              </div>
            ),
            caption:
              'The felt sense is not a thought, though it can become one. It is not a raw physical sensation, though it lives in the body. It is the body\'s way of holding the meaning of a whole situation before the mind can articulate it.',
          },
          {
            visual: (
              <div className="flex flex-col items-center gap-3 py-4">
                <div className="space-y-2 max-w-xs">
                  {[
                    'Walking into a room and sensing something is wrong',
                    'Knowing you need to leave a conversation before you know why',
                    'A heaviness in your chest when you think about a particular person',
                    'A rightness in your body when a decision finally clicks',
                    'An uneasy "something" about a situation you cannot name',
                  ].map((item, i) => (
                    <motion.div
                      key={i}
                      className="flex items-center gap-3 bg-surface rounded-calm px-3 py-2 border border-line-soft"
                      initial={{ opacity: 0, x: -8 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: i * 0.1 }}
                    >
                      <div className="w-2 h-2 rounded-full flex-shrink-0" style={{ backgroundColor: SAGE }} />
                      <p className="text-xs font-ui text-ink-secondary">{item}</p>
                    </motion.div>
                  ))}
                </div>
              </div>
            ),
            caption:
              'You have experienced felt sense many times, even if you have never had a name for it. These moments -- when the body knows something the mind has not yet articulated -- are the felt sense at work.',
          },
          {
            visual: (
              <div className="flex flex-col items-center gap-4 py-4">
                <div className="grid grid-cols-3 gap-3 max-w-sm">
                  {[
                    { label: 'Emotion', desc: '"I feel angry"', type: 'specific' },
                    { label: 'Sensation', desc: '"My jaw is tight"', type: 'specific' },
                    { label: 'Thought', desc: '"That was unfair"', type: 'specific' },
                  ].map((item, i) => (
                    <div key={i} className="bg-surface rounded-calm p-2 border border-line-soft text-center opacity-60">
                      <p className="text-[10px] font-ui font-medium text-ink-primary">{item.label}</p>
                      <p className="text-[8px] text-ink-tertiary mt-1">{item.desc}</p>
                    </div>
                  ))}
                </div>
                <motion.div
                  className="bg-surface rounded-calm p-3 border-2 text-center max-w-[200px]"
                  style={{ borderColor: SAGE }}
                  animate={{ scale: [1, 1.03, 1] }}
                  transition={{ duration: 3, repeat: Infinity }}
                >
                  <p className="text-xs font-ui font-medium" style={{ color: SAGE }}>Felt sense</p>
                  <p className="text-[9px] text-ink-tertiary mt-1">
                    The whole feel of the situation -- anger + jaw + unfairness + something
                    else that does not have a word yet
                  </p>
                </motion.div>
              </div>
            ),
            caption:
              'An emotion is one thread. A sensation is one thread. A thought is one thread. The felt sense is the entire fabric -- all of it held together in a bodily knowing that is more than the sum of its parts.',
          },
        ]}
      />

      <section className="my-8 max-w-reading mx-auto">
        <p className="font-reading text-ink-secondary leading-relaxed">
          Gendlin's most important finding was that this felt sense is not static. When you attend
          to it with gentle curiosity -- not analyzing it, just being with it -- it shifts. He
          called this shift a "felt shift." Something releases, opens, or clarifies. New
          understanding emerges not from the mind thinking harder, but from the body being heard.
          This is the foundation of the practice Gendlin called Focusing, which we will explore
          step by step in the lessons ahead.
        </p>
      </section>

      <InteractiveQuiz
        questions={[
          {
            prompt: 'A felt sense is best described as:',
            options: [
              { id: 'emotion', label: 'A strong emotion like anger or sadness', correct: false },
              { id: 'holistic', label: 'A vague, holistic bodily awareness of a whole situation', correct: true },
              { id: 'pain', label: 'A physical sensation like pain or tension', correct: false },
            ],
          },
          {
            prompt: 'Gendlin discovered that successful therapy clients:',
            options: [
              { id: 'analyze', label: 'Analyzed their problems more thoroughly', correct: false },
              { id: 'slowed', label: 'Slowed down and attended to a vague bodily sense', correct: true },
              { id: 'positive', label: 'Focused on staying positive', correct: false },
            ],
          },
          {
            prompt: 'When you attend to a felt sense with gentle curiosity, it tends to:',
            options: [
              { id: 'stay', label: 'Stay exactly the same', correct: false },
              { id: 'disappear', label: 'Immediately disappear', correct: false },
              { id: 'shift', label: 'Shift, open, or clarify in some way', correct: true },
            ],
          },
        ]}
      />

      <FeynmanCheck
        id="felt-sense-what-is-feynman"
        prompt="Explain felt sense to someone who has never heard the term. Help them understand how it differs from emotions and physical sensations, and why Gendlin thought it was so important."
        rubric={[
          'You distinguished felt sense from emotions and physical sensations.',
          'You described it as holistic, vague, and body-based.',
          'You mentioned Gendlin\'s research on what makes therapy work.',
          'You gave an everyday example someone could recognize.',
        ]}
      />

      <div className="flex justify-center my-8">
        <BreathingDot size={48} />
      </div>

      <footer className="mt-16 pt-8 border-t border-line-soft">
        <div className="flex items-center justify-between">
          <div>
            <p className="text-sm text-ink-tertiary font-ui">Lesson 1 of 5 &middot; Felt Sense</p>
            <p className="text-sm text-ink-secondary font-ui mt-1">Next: Clearing a space</p>
          </div>
          <button onClick={onComplete} className="btn btn-primary">Continue</button>
        </div>
      </footer>
    </article>
  )
}
