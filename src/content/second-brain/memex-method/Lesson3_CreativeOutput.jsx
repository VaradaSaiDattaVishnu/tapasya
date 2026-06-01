import { motion } from 'framer-motion'
import {
  FeynmanCheck,
  Prompt,
} from '../../../components/widgets'
import {
  VisualStepExplainer,
  InteractiveQuiz,
} from '../../../components/visuals'

/**
 * Lesson 3 -- Creative Output
 * The purpose of a second brain: not hoarding, but creating.
 * Writing, teaching, building from linked knowledge.
 * Luhmann's Zettelkasten as a conversation partner.
 */

const SAGE = '#4F7A5A'
const AMBER = '#B89466'
const SLATE = '#5B6F8C'

export default function Lesson3_CreativeOutput({
  onComplete,
  learnTerm,
  addJournalEntry,
  savePromptAnswer,
}) {
  return (
    <article className="px-6 py-12 max-w-3xl mx-auto">
      <header className="mb-8 text-center">
        <h1 className="font-ui text-ink-primary text-3xl font-bold mb-2">
          Creative Output
        </h1>
        <p className="font-ui text-ink-secondary text-lg">
          A second brain is not a warehouse. It is a workshop.
        </p>
      </header>

      {/* Research text */}
      <section className="my-8 max-w-2xl mx-auto">
        <p className="font-reading text-ink-secondary leading-relaxed mb-4">
          There is a quiet trap in building a knowledge system: the illusion that collecting is
          the same as understanding. The psychologist Robert Bjork calls this "illusions of
          competence" -- the feeling of knowing something because you have it saved somewhere,
          even though you have never processed or used it. Highlighting a passage feels productive.
          Having a folder full of clippings feels like progress. But unless those inputs are
          transformed into your own thinking, they remain someone else's ideas sitting on your shelf.
        </p>
        <p className="font-reading text-ink-secondary leading-relaxed mb-4">
          Niklas Luhmann never thought of his Zettelkasten as a storage system. He described it
          as a partner in a conversation. He would write a note, place it among his existing cards,
          and the act of finding where it connected would often surprise him -- leading to
          combinations he had not anticipated. His writing process was not "sit down and produce
          from scratch." It was "look at what the note system has been generating and shape it into
          a manuscript." By the time he sat down to write, much of the hard thinking had already
          happened inside the Zettelkasten.
        </p>
        <p className="font-reading text-ink-secondary leading-relaxed">
          The same principle applies to your Memex. The purpose of capturing, linking, and reviewing
          is not to build a bigger collection. It is to create conditions for creative output:
          writing an essay, teaching someone a concept, making a decision with clarity, building
          something that did not exist before. The output is the point. Everything else is
          preparation.
        </p>
      </section>

      {/* ---- VISUAL EXPLAINER: input -> process -> output ---- */}
      <VisualStepExplainer
        title="From input to output"
        steps={[
          {
            visual: (
              <div className="flex flex-col items-center gap-3 py-4">
                <motion.div className="flex items-center gap-4">
                  {[
                    { label: 'Input', desc: 'Books, articles, conversations', color: AMBER, icon: 'in' },
                    { label: 'Process', desc: 'Link, connect, review', color: SLATE, icon: 'cog' },
                    { label: 'Output', desc: 'Write, teach, build', color: SAGE, icon: 'out' },
                  ].map((stage, i) => (
                    <div key={stage.label} className="flex items-center gap-3">
                      <motion.div
                        className="text-center"
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: i * 0.3, duration: 0.4 }}
                      >
                        <div
                          className="w-20 h-20 rounded-full border-2 flex flex-col items-center justify-center"
                          style={{ borderColor: stage.color }}
                        >
                          <span className="font-ui text-xs font-bold" style={{ color: stage.color }}>
                            {stage.label}
                          </span>
                          <span className="font-ui text-[8px] text-ink-tertiary text-center leading-tight mt-0.5">
                            {stage.desc}
                          </span>
                        </div>
                      </motion.div>
                      {i < 2 && (
                        <motion.svg
                          width="24" height="12" viewBox="0 0 24 12" fill="none"
                          animate={{ x: [0, 4, 0] }}
                          transition={{ duration: 1.5, repeat: Infinity }}
                        >
                          <path d="M0 6H20M20 6L15 1M20 6L15 11" stroke={SLATE} strokeWidth="1.5" />
                        </motion.svg>
                      )}
                    </div>
                  ))}
                </motion.div>
              </div>
            ),
            caption:
              'A healthy knowledge system has a clear direction: inputs are processed through your linked notes and transformed into original output. Without the output stage, you are collecting, not thinking.',
          },
          {
            visual: (
              <div className="flex flex-col items-center gap-4 py-4">
                <div className="grid grid-cols-2 gap-6 max-w-sm w-full">
                  <div className="bg-surface rounded-calm p-4 border-2 text-center" style={{ borderColor: AMBER }}>
                    <p className="font-ui text-sm font-semibold" style={{ color: AMBER }}>Collector's trap</p>
                    <div className="mt-3 space-y-1">
                      <p className="text-xs font-ui text-ink-tertiary">Save everything</p>
                      <p className="text-xs font-ui text-ink-tertiary">Highlight and clip</p>
                      <p className="text-xs font-ui text-ink-tertiary">Feel productive</p>
                      <p className="text-xs font-ui" style={{ color: AMBER }}>Never actually use it</p>
                    </div>
                  </div>
                  <div className="bg-surface rounded-calm p-4 border-2 text-center" style={{ borderColor: SAGE }}>
                    <p className="font-ui text-sm font-semibold" style={{ color: SAGE }}>Creator's mindset</p>
                    <div className="mt-3 space-y-1">
                      <p className="text-xs font-ui text-ink-tertiary">Capture selectively</p>
                      <p className="text-xs font-ui text-ink-tertiary">Rewrite in your words</p>
                      <p className="text-xs font-ui text-ink-tertiary">Connect to existing notes</p>
                      <p className="text-xs font-ui" style={{ color: SAGE }}>Create from connections</p>
                    </div>
                  </div>
                </div>
              </div>
            ),
            caption:
              'The collector saves everything and creates nothing. The creator saves selectively, processes through their own thinking, and uses their notes as raw material for original work.',
          },
          {
            visual: (
              <div className="flex flex-col items-center gap-3 py-4">
                <div className="bg-surface rounded-calm p-5 border border-line-soft max-w-sm w-full">
                  <p className="font-ui text-xs font-semibold mb-3" style={{ color: SAGE }}>
                    What output looks like
                  </p>
                  {[
                    { form: 'Writing', example: 'An essay shaped by linked notes' },
                    { form: 'Teaching', example: 'Explaining a concept in your own words' },
                    { form: 'Deciding', example: 'A decision informed by reviewed evidence' },
                    { form: 'Building', example: 'A project grounded in connected research' },
                    { form: 'Conversing', example: 'A discussion where you draw on deep knowledge' },
                  ].map((item, i) => (
                    <motion.div
                      key={item.form}
                      className="flex items-start gap-3 py-1.5"
                      initial={{ opacity: 0, x: -8 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: i * 0.12, duration: 0.3 }}
                    >
                      <span className="font-ui text-xs font-semibold text-ink-primary w-20 flex-shrink-0">
                        {item.form}
                      </span>
                      <span className="font-ui text-xs text-ink-tertiary">{item.example}</span>
                    </motion.div>
                  ))}
                </div>
              </div>
            ),
            caption:
              'Output is not limited to published writing. Teaching someone, making a well-informed decision, or having a richer conversation -- all of these count as creative output from your knowledge system.',
          },
        ]}
      />

      {/* Luhmann context */}
      <section className="my-8 max-w-2xl mx-auto">
        <p className="font-reading text-ink-secondary leading-relaxed mb-4">
          Luhmann's method offers a gentle reframe for anyone who feels pressure to produce.
          He did not force output. He let his note system accumulate connections until themes
          emerged on their own. "I never force myself to do anything I don't feel like," he
          said in a 1987 interview. "Whenever I am stuck, I leave it and do something else."
          The system held his thinking for him while he stepped away. When he returned, the
          connections were still there, often richer than before.
        </p>
        <p className="font-reading text-ink-secondary leading-relaxed">
          This is worth sitting with. Your Memex does not demand productivity. It holds your
          thinking patiently and lets you return to it whenever you are ready. The creative
          output will come -- not from pressure, but from the natural accumulation of connected ideas.
        </p>
      </section>

      {/* ---- PROMPT ---- */}
      <section className="my-10">
        <Prompt
          id="memex-creative-output-prompt"
          question="Imagine you have been linking notes for six months and clusters of connected ideas have formed. What would you want to create from them? An essay? A lesson for someone? A personal decision framework? There is no wrong answer -- just notice what calls to you."
          onSave={savePromptAnswer}
        />
      </section>

      {/* ---- QUIZ ---- */}
      <InteractiveQuiz
        questions={[
          {
            prompt: 'What does Robert Bjork call the feeling of knowing something just because you saved it?',
            options: [
              { id: 'overload', label: 'Information overload', correct: false },
              { id: 'illusions', label: 'Illusions of competence', correct: true },
              { id: 'bias', label: 'Confirmation bias', correct: false },
            ],
          },
          {
            prompt: 'How did Luhmann describe his writing process?',
            options: [
              { id: 'outline', label: 'He wrote detailed outlines first', correct: false },
              { id: 'notes', label: 'He shaped manuscripts from connections his note system had already generated', correct: true },
              { id: 'draft', label: 'He wrote first drafts without any notes', correct: false },
            ],
          },
          {
            prompt: 'What is the purpose of a second brain?',
            options: [
              { id: 'store', label: 'To store as many ideas as possible', correct: false },
              { id: 'create', label: 'To create conditions for original thinking and output', correct: true },
              { id: 'backup', label: 'To back up your biological memory', correct: false },
            ],
          },
        ]}
      />

      {/* ---- FeynmanCheck ---- */}
      <FeynmanCheck
        id="memex-method-L3-feynman"
        prompt="Explain to someone who saves hundreds of bookmarks but never does anything with them why collecting is not the same as understanding. How would you help them shift toward creative output?"
        rubric={[
          'You described the difference between collecting and processing.',
          'You mentioned illusions of competence or a similar concept.',
          'You suggested a concrete shift toward creating output from notes.',
          'Your tone was encouraging, not judgmental.',
        ]}
      />

      <footer className="mt-16 pt-8 border-t border-line-soft">
        <div className="flex items-center justify-between">
          <div>
            <p className="text-sm text-ink-tertiary font-ui">
              Lesson 3 of 4 &middot; The Memex Method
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
