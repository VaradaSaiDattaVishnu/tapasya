import { motion } from 'framer-motion'
import {
  FeynmanCheck,
  DragMatch,
} from '../../../components/widgets'
import {
  VisualStepExplainer,
} from '../../../components/visuals'

/**
 * Lesson 2 -- High-Context vs Low-Context Communication
 * Edward Hall's framework: explicit (low-context) vs implicit
 * (high-context) meaning-making in communication.
 */

export default function Lesson2_HighLowContext({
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
          High-Context and Low-Context Communication
        </h1>
        <p className="font-ui text-ink-secondary text-lg">
          Some cultures say everything. Others say just enough -- and expect you to read the rest.
        </p>
      </header>

      {/* Research text */}
      <section className="my-8 max-w-2xl mx-auto">
        <p className="font-reading text-ink-secondary leading-relaxed mb-4">
          Anthropologist Edward T. Hall introduced the distinction between high-context
          and low-context cultures in 1976. In low-context communication, meaning is
          carried primarily by the words themselves. Messages are explicit, direct, and
          detailed. In high-context communication, meaning is carried by shared context,
          relationships, and what is left unsaid. Messages are indirect, nuanced, and
          rely on the listener to read between the lines.
        </p>
        <p className="font-reading text-ink-secondary leading-relaxed mb-4">
          Neither style is superior. Low-context communication is efficient for
          strangers and diverse groups where shared context cannot be assumed.
          High-context communication is efficient for close-knit groups where
          shared understanding runs deep and explicit statements can feel
          patronizing or even insulting ("Why are you explaining something we
          both already know?").
        </p>
        <p className="font-reading text-ink-secondary leading-relaxed">
          The friction arises when high-context and low-context communicators interact
          without realizing they are operating on different assumptions. The low-context
          person thinks the high-context person is vague or evasive. The high-context
          person thinks the low-context person is blunt or unsophisticated. Both are
          wrong. They are speaking different languages of directness.
        </p>
      </section>

      {/* ---- VISUAL EXPLAINER ---- */}
      <VisualStepExplainer
        title="The context spectrum"
        steps={[
          {
            visual: (
              <div className="flex flex-col items-center gap-3 py-4">
                <div className="w-full max-w-md">
                  <div className="flex justify-between mb-2">
                    <span className="text-[10px] font-ui font-semibold" style={{ color: '#4F7A5A' }}>Low-context</span>
                    <span className="text-[10px] font-ui font-semibold" style={{ color: '#5B6F8C' }}>High-context</span>
                  </div>
                  <div className="h-3 rounded-full w-full" style={{ background: 'linear-gradient(to right, #4F7A5A, #5B6F8C)' }} />
                  <div className="flex justify-between mt-2">
                    <span className="text-[9px] font-reading text-ink-tertiary">Meaning in words</span>
                    <span className="text-[9px] font-reading text-ink-tertiary">Meaning in context</span>
                  </div>
                  <div className="mt-4 grid grid-cols-2 gap-3">
                    <div className="bg-surface rounded-calm p-3 border border-line-soft">
                      <p className="text-[10px] font-ui font-semibold mb-1" style={{ color: '#4F7A5A' }}>Low-context signals</p>
                      <ul className="space-y-1">
                        <li className="text-[9px] font-reading text-ink-tertiary">Explicit instructions</li>
                        <li className="text-[9px] font-reading text-ink-tertiary">Written contracts valued</li>
                        <li className="text-[9px] font-reading text-ink-tertiary">Direct "no"</li>
                        <li className="text-[9px] font-reading text-ink-tertiary">Facts stated plainly</li>
                      </ul>
                    </div>
                    <div className="bg-surface rounded-calm p-3 border border-line-soft">
                      <p className="text-[10px] font-ui font-semibold mb-1" style={{ color: '#5B6F8C' }}>High-context signals</p>
                      <ul className="space-y-1">
                        <li className="text-[9px] font-reading text-ink-tertiary">Implied expectations</li>
                        <li className="text-[9px] font-reading text-ink-tertiary">Relationship trust valued</li>
                        <li className="text-[9px] font-reading text-ink-tertiary">Indirect refusal</li>
                        <li className="text-[9px] font-reading text-ink-tertiary">Meaning requires context</li>
                      </ul>
                    </div>
                  </div>
                </div>
              </div>
            ),
            caption:
              'Context style is a spectrum, not a binary. Every person and every culture sits somewhere along it, and the same person may shift depending on the relationship and situation.',
          },
          {
            visual: (
              <div className="flex flex-col items-center gap-3 py-4">
                <div className="bg-surface rounded-calm p-5 border border-line-soft max-w-sm w-full">
                  <p className="font-ui text-xs font-semibold text-ink-primary mb-3 text-center">
                    The same "no" in two styles
                  </p>
                  <div className="space-y-3">
                    <div className="p-3 rounded-calm" style={{ backgroundColor: 'rgba(79,122,90,0.06)' }}>
                      <p className="text-[10px] font-ui font-semibold mb-1" style={{ color: '#4F7A5A' }}>Low-context "no"</p>
                      <p className="text-[10px] font-reading text-ink-secondary italic">
                        "No, that does not work for me. Here is what I would prefer instead."
                      </p>
                    </div>
                    <div className="p-3 rounded-calm" style={{ backgroundColor: 'rgba(91,111,140,0.06)' }}>
                      <p className="text-[10px] font-ui font-semibold mb-1" style={{ color: '#5B6F8C' }}>High-context "no"</p>
                      <p className="text-[10px] font-reading text-ink-secondary italic">
                        "That is an interesting idea. It might be difficult to implement given
                        our current situation. Perhaps we could explore other options."
                      </p>
                    </div>
                    <motion.div
                      className="p-2 rounded-calm text-center"
                      style={{ backgroundColor: 'rgba(184,148,102,0.06)' }}
                      animate={{ opacity: [0.7, 1, 0.7] }}
                      transition={{ duration: 3, repeat: Infinity }}
                    >
                      <p className="text-[9px] font-reading text-ink-tertiary">
                        Both of these are "no." A low-context listener may miss the second one entirely.
                      </p>
                    </motion.div>
                  </div>
                </div>
              </div>
            ),
            caption:
              'The high-context "no" is not evasive. It is considerate within its own framework -- it preserves the other person\'s face and the relationship. Mistaking it for a "maybe" can cause real problems.',
          },
        ]}
      />

      {/* ---- DRAG MATCH ---- */}
      <section className="my-10">
        <DragMatch
          id="high-low-context-sort"
          instruction="Sort each communication behavior by whether it reflects a low-context or high-context style."
          pairs={[
            { term: 'Sending a detailed email with explicit action items', match: 'Low-context' },
            { term: 'Expecting a colleague to "just know" what needs to happen', match: 'High-context' },
            { term: 'Saying "that might be challenging" when you mean "no"', match: 'High-context' },
            { term: 'Asking directly: "Do you agree or disagree?"', match: 'Low-context' },
            { term: 'Reading the room before making a request', match: 'High-context' },
            { term: 'Writing everything down in a formal contract', match: 'Low-context' },
          ]}
        />
      </section>

      {/* ---- FeynmanCheck ---- */}
      <FeynmanCheck
        id="cultural-calibration-high-low-feynman"
        prompt={"Explain Edward Hall's high-context vs low-context distinction to someone. Give an example of how a misunderstanding can occur when a high-context communicator and a low-context communicator interact. Why is neither style \"better\"?"}
        rubric={[
          'You clearly defined high-context and low-context communication.',
          'You gave a concrete example of cross-style miscommunication.',
          'You explained why neither style is inherently superior.',
          'You noted that context style is a spectrum, not a binary.',
        ]}
      />

      {/* ---- Footer ---- */}
      <footer className="mt-16 pt-8 border-t border-line-soft">
        <div className="flex items-center justify-between">
          <div>
            <p className="text-sm text-ink-tertiary font-ui">
              Lesson 2 of 4 &middot; Cultural Calibration
            </p>
            <p className="text-sm text-ink-secondary font-ui mt-1">
              Next: Avoiding Projection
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
