import { motion } from 'framer-motion'
import {
  FeynmanCheck,
  ReflectionJournal,
  NervousSystemCheckin,
  BreathingDot,
  BranchScenario,
} from '../../../components/widgets'
import { VisualStepExplainer } from '../../../components/visuals'

/**
 * Lesson 4 -- Asking
 * Asking the felt sense gently: "What is this about?"
 * Not analyzing -- receiving what comes.
 */

const SAGE = '#4F7A5A'
const AMBER = '#B89466'

export default function Lesson4_Asking({
  onComplete,
  learnTerm,
  addJournalEntry,
  savePromptAnswer,
}) {
  return (
    <article className="px-6 py-12 max-w-3xl mx-auto">
      <header className="mb-8 text-center">
        <h1 className="font-ui text-ink-primary text-3xl font-bold mb-2">
          Asking
        </h1>
        <p className="font-ui text-ink-secondary text-lg">
          Asking gently, and waiting for what comes.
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
          You have cleared a space. You have found a felt sense. You have a handle -- a word or
          image that captures its quality. Now comes the step that most distinguishes Focusing from
          ordinary thinking: asking. But this is not the kind of asking your mind is used to. This
          is not analyzing, figuring out, or demanding answers. This is asking the way you might
          ask a shy animal to come closer. Gently. With patience. Without grabbing.
        </p>
        <p className="font-reading text-ink-secondary leading-relaxed mb-4">
          Gendlin suggested several forms of asking. You might ask: "What is it about this that
          makes it so heavy?" Or: "What does this part need?" Or simply: "What is the worst of
          this?" You direct the question not to your mind but to the felt sense itself -- to the
          body. Then you wait. Not thinking. Not guessing. Waiting the way you wait for a friend
          to find the words for something difficult.
        </p>
        <p className="font-reading text-ink-secondary leading-relaxed">
          The answer, when it comes, does not come as a conclusion. It comes as a shift -- a
          loosening, a new image, a word that was not available before. Sometimes it comes
          immediately. Sometimes it takes minutes. Sometimes it comes later, in the shower, in a
          dream, on a walk. The key is that you do not manufacture the answer. You receive it.
        </p>
      </section>

      <VisualStepExplainer
        title="Asking vs. analyzing"
        steps={[
          {
            visual: (
              <div className="flex flex-col items-center gap-4 py-4">
                <div className="grid grid-cols-2 gap-4 max-w-sm">
                  <motion.div
                    className="bg-surface rounded-calm p-3 border-2 text-center"
                    style={{ borderColor: AMBER }}
                    animate={{ opacity: [0.7, 1, 0.7] }}
                    transition={{ duration: 3, repeat: Infinity }}
                  >
                    <p className="text-[10px] font-ui font-medium" style={{ color: AMBER }}>Analyzing</p>
                    <div className="mt-2 space-y-1">
                      <p className="text-[8px] text-ink-tertiary">Comes from the mind</p>
                      <p className="text-[8px] text-ink-tertiary">Demands answers</p>
                      <p className="text-[8px] text-ink-tertiary">Figures things out</p>
                      <p className="text-[8px] text-ink-tertiary">Imposes meaning</p>
                    </div>
                  </motion.div>
                  <motion.div
                    className="bg-surface rounded-calm p-3 border-2 text-center"
                    style={{ borderColor: SAGE }}
                    animate={{ opacity: [0.7, 1, 0.7] }}
                    transition={{ duration: 3, repeat: Infinity, delay: 1.5 }}
                  >
                    <p className="text-[10px] font-ui font-medium" style={{ color: SAGE }}>Asking</p>
                    <div className="mt-2 space-y-1">
                      <p className="text-[8px] text-ink-tertiary">Directed at the body</p>
                      <p className="text-[8px] text-ink-tertiary">Waits patiently</p>
                      <p className="text-[8px] text-ink-tertiary">Receives what comes</p>
                      <p className="text-[8px] text-ink-tertiary">Discovers meaning</p>
                    </div>
                  </motion.div>
                </div>
                <p className="text-xs font-ui text-ink-tertiary mt-2 text-center max-w-xs">
                  Analyzing pushes toward the felt sense. Asking invites it to speak.
                </p>
              </div>
            ),
            caption:
              'Most of us are trained to analyze. We are very good at thinking our way through problems. But the felt sense does not respond to analysis. It responds to gentle, patient inquiry -- the kind that leaves space for something unexpected to emerge.',
          },
          {
            visual: (
              <div className="flex flex-col items-center gap-3 py-4">
                <div className="space-y-2 max-w-xs">
                  {[
                    '"What is it about this that feels so...?"',
                    '"What does this need?"',
                    '"What is the worst of this?"',
                    '"What would it feel like if this were resolved?"',
                    '"What is this not letting me see?"',
                  ].map((question, i) => (
                    <motion.div
                      key={i}
                      className="bg-surface rounded-calm px-3 py-2 border border-line-soft text-center"
                      initial={{ opacity: 0, y: 4 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: i * 0.12 }}
                    >
                      <p className="text-xs font-ui text-ink-secondary italic">{question}</p>
                    </motion.div>
                  ))}
                </div>
                <p className="text-xs font-ui text-ink-tertiary mt-2 text-center max-w-xs">
                  Any of these can be directed at the felt sense. Choose whichever one feels right.
                </p>
              </div>
            ),
            caption:
              'These are not scripts to follow rigidly. They are invitations. The right question is the one that creates an opening -- a sense of curiosity directed inward, toward the body\'s knowing.',
          },
        ]}
      />

      <section className="my-8 max-w-reading mx-auto">
        <p className="font-reading text-ink-secondary leading-relaxed">
          The hardest part of asking is the waiting. We are conditioned to expect immediate answers.
          When we ask a question, the mind leaps in with theories, explanations, narratives. In
          Focusing, you let those go. You notice them, acknowledge that the mind is trying to help,
          and return your attention to the felt sense. The answer you are waiting for comes from a
          different place -- slower, deeper, more embodied. It often surprises you. That surprise
          is a good sign. It means you received something new rather than recycling what you already
          knew.
        </p>
      </section>

      {/* ---- BRANCH SCENARIO ---- */}
      <section className="my-10">
        <BranchScenario
          id="asking-vs-analyzing"
          scenario="You are sitting with a felt sense in your chest -- something tight and uneasy about a relationship. You have the handle 'guarded.' Now you want to understand more. What do you do?"
          branches={[
            {
              id: 'analyze',
              label: 'I think about all the reasons I might feel guarded and try to identify the cause',
              feedback:
                'This is analyzing -- the mind taking over and trying to solve the puzzle. Notice how it moves you away from the body and into the head. The felt sense often has its own answer, and it may be different from what the mind constructs. In Focusing, you would return to the body and ask more gently.',
            },
            {
              id: 'ask',
              label: 'I ask the guarded feeling gently: "What is it about this that makes you guard?" and wait',
              feedback:
                'This is Focusing. You are directing your question to the felt sense itself, not to your analytical mind. And then -- the crucial part -- you wait. You do not answer for it. You let it show you. Whatever comes, even if it is silence, is the next step.',
            },
            {
              id: 'dismiss',
              label: 'I tell myself I already know what this is about and move on',
              feedback:
                'This is the mind closing the inquiry before the body has spoken. We often think we already know, and sometimes we do. But the felt sense may hold something that your existing understanding has not reached. The gift of asking is discovering what you did not yet know you knew.',
            },
          ]}
          onAnswer={savePromptAnswer}
        />
      </section>

      <FeynmanCheck
        id="asking-feynman"
        prompt="Explain the Focusing step of asking to someone who is very analytical. How is asking different from thinking through a problem? Why does it matter to wait rather than jump to answers? What kind of answer does the body give?"
        rubric={[
          'You clearly distinguished asking from analyzing.',
          'You explained that the question is directed at the felt sense, not the mind.',
          'You described the importance of patience and not manufacturing answers.',
          'You noted that the body\'s answer often comes as a shift or surprise, not a conclusion.',
        ]}
      />

      <section className="my-10">
        <ReflectionJournal
          prompt="Have you ever had an experience where you 'just knew' something before you could explain why? A decision that felt right in the body before the mind caught up? What was that like? If nothing comes to mind, that is fine too."
          lessonId="trauma.felt-sense.asking"
          onSave={addJournalEntry}
        />
      </section>

      <div className="flex justify-center my-8">
        <BreathingDot size={48} />
      </div>

      <footer className="mt-16 pt-8 border-t border-line-soft">
        <div className="flex items-center justify-between">
          <div>
            <p className="text-sm text-ink-tertiary font-ui">Lesson 4 of 5 &middot; Felt Sense</p>
            <p className="text-sm text-ink-secondary font-ui mt-1">Next: Receiving</p>
          </div>
          <button onClick={onComplete} className="btn btn-primary">Continue</button>
        </div>
      </footer>
    </article>
  )
}
