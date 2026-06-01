import { motion } from 'framer-motion'
import {
  FeynmanCheck,
} from '../../../components/widgets'
import {
  VisualStepExplainer,
  InteractiveQuiz,
} from '../../../components/visuals'

/**
 * Lesson 1 -- Vannevar Bush
 * The 1945 essay "As We May Think" and the Memex vision.
 * How associative trails prefigured hypertext, the web,
 * and modern personal knowledge management.
 */

const SAGE = '#4F7A5A'
const AMBER = '#B89466'
const SLATE = '#5B6F8C'

function MemexDeskVisual() {
  const parts = [
    { label: 'Desk surface', sub: 'All knowledge at your fingertips', y: 0 },
    { label: 'Microfilm storage', sub: 'Compressed library inside', y: 1 },
    { label: 'Translucent screens', sub: 'View any document instantly', y: 2 },
    { label: 'Lever controls', sub: 'Create trails between items', y: 3 },
  ]

  return (
    <div className="bg-surface rounded-calm p-5 border border-line-soft max-w-sm mx-auto">
      {parts.map((part, i) => (
        <motion.div
          key={part.label}
          className="flex items-start gap-3 py-2"
          initial={{ opacity: 0, x: -12 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: i * 0.15, duration: 0.4 }}
        >
          <div
            className="w-8 h-8 rounded-full border-2 flex items-center justify-center flex-shrink-0 mt-0.5"
            style={{ borderColor: SAGE }}
          >
            <span className="font-ui text-xs font-bold" style={{ color: SAGE }}>
              {i + 1}
            </span>
          </div>
          <div>
            <p className="font-ui text-sm font-semibold text-ink-primary">{part.label}</p>
            <p className="font-ui text-xs text-ink-tertiary">{part.sub}</p>
          </div>
        </motion.div>
      ))}
    </div>
  )
}

export default function Lesson1_VannevarBush({
  onComplete,
  learnTerm,
  addJournalEntry,
  savePromptAnswer,
}) {
  return (
    <article className="px-6 py-12 max-w-3xl mx-auto">
      <header className="mb-8 text-center">
        <h1 className="font-ui text-ink-primary text-3xl font-bold mb-2">
          Vannevar Bush and the Memex
        </h1>
        <p className="font-ui text-ink-secondary text-lg">
          A 1945 vision of personal knowledge management that still shapes how we think today.
        </p>
      </header>

      {/* Research text */}
      <section className="my-8 max-w-2xl mx-auto">
        <p className="font-reading text-ink-secondary leading-relaxed mb-4">
          In July 1945, Vannevar Bush -- the engineer who had coordinated the entire US scientific
          effort during World War II -- published an essay in The Atlantic called "As We May Think."
          The war was ending, and Bush was asking a simple question: now that thousands of scientists
          were about to return to peacetime work, how would they manage the growing mountain of human
          knowledge?
        </p>
        <p className="font-reading text-ink-secondary leading-relaxed mb-4">
          His answer was the Memex: a hypothetical desk-sized device that could store a personal
          library on microfilm, display any document on translucent screens, and -- crucially --
          let the user create "trails" linking one document to another. Bush observed that the
          human mind works by association, not by alphabetical index. One thought leads to another
          through webs of meaning, not through categories imposed from outside.
        </p>
        <p className="font-reading text-ink-secondary leading-relaxed">
          Bush's insight was radical for its time: the filing cabinet, the card catalogue, the
          hierarchical index -- all of these forced knowledge into rigid structures that did not
          match how people actually think. The Memex would let knowledge flow along the paths the
          thinker naturally followed. These "associative trails" would become the user's most
          valuable intellectual asset -- more valuable than any individual document.
        </p>
      </section>

      {/* ---- VISUAL EXPLAINER: Bush's vision ---- */}
      <VisualStepExplainer
        title="Bush's vision: from desk to trails"
        steps={[
          {
            visual: <MemexDeskVisual />,
            caption:
              'The Memex was imagined as a physical desk containing a compressed personal library. The user could call up any document, view it on screens, and create permanent links between related items.',
          },
          {
            visual: (
              <div className="flex flex-col items-center gap-4 py-4">
                <div className="grid grid-cols-2 gap-6 max-w-sm w-full">
                  <div className="bg-surface rounded-calm p-4 border-2 text-center" style={{ borderColor: AMBER }}>
                    <p className="font-ui text-sm font-semibold" style={{ color: AMBER }}>Hierarchical filing</p>
                    <div className="mt-3 space-y-1">
                      <p className="text-xs font-ui text-ink-tertiary">Alphabetical index</p>
                      <p className="text-xs font-ui text-ink-tertiary">One location per item</p>
                      <p className="text-xs font-ui text-ink-tertiary">Rigid categories</p>
                      <p className="text-xs font-ui" style={{ color: AMBER }}>Fights how you think</p>
                    </div>
                  </div>
                  <div className="bg-surface rounded-calm p-4 border-2 text-center" style={{ borderColor: SAGE }}>
                    <p className="font-ui text-sm font-semibold" style={{ color: SAGE }}>Associative trails</p>
                    <div className="mt-3 space-y-1">
                      <p className="text-xs font-ui text-ink-tertiary">Linked by meaning</p>
                      <p className="text-xs font-ui text-ink-tertiary">Many connections per item</p>
                      <p className="text-xs font-ui text-ink-tertiary">Flexible paths</p>
                      <p className="text-xs font-ui" style={{ color: SAGE }}>Follows how you think</p>
                    </div>
                  </div>
                </div>
              </div>
            ),
            caption:
              'Hierarchical filing forces knowledge into a single location. Associative trails let the same idea connect to many others, mirroring the way memory and thought actually work.',
          },
          {
            visual: (
              <div className="flex flex-col items-center gap-3 py-4">
                <motion.div className="flex items-center gap-4">
                  {[
                    { year: '1945', label: 'Memex', desc: 'Associative trails' },
                    { year: '1965', label: 'Hypertext', desc: 'Ted Nelson coins the term' },
                    { year: '1991', label: 'World Wide Web', desc: 'Links between pages' },
                    { year: 'Now', label: 'PKM tools', desc: 'Your second brain' },
                  ].map((item, i) => (
                    <motion.div
                      key={item.year}
                      className="text-center"
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: i * 0.3, duration: 0.4 }}
                    >
                      <div
                        className="w-16 h-16 rounded-full border-2 flex items-center justify-center"
                        style={{ borderColor: i === 3 ? SAGE : SLATE }}
                      >
                        <span className="font-ui text-[10px] text-ink-secondary text-center leading-tight">{item.label}</span>
                      </div>
                      <p className="text-[10px] font-ui font-semibold text-ink-tertiary mt-1">{item.year}</p>
                      <p className="text-[9px] font-ui text-ink-tertiary">{item.desc}</p>
                    </motion.div>
                  ))}
                </motion.div>
              </div>
            ),
            caption:
              'Bush\'s 1945 idea of linked trails directly inspired Ted Nelson\'s hypertext, Tim Berners-Lee\'s World Wide Web, and today\'s personal knowledge management tools. The core idea -- link by association -- has never changed.',
          },
        ]}
      />

      {/* More context */}
      <section className="my-8 max-w-2xl mx-auto">
        <p className="font-reading text-ink-secondary leading-relaxed mb-4">
          What makes Bush's essay so enduring is not the technology he imagined -- microfilm desks
          never materialized. It is the principle underneath: that your personal web of connections
          between ideas is the most important thing you create. The documents themselves are raw
          material. The trails you build through them are the thinking.
        </p>
        <p className="font-reading text-ink-secondary leading-relaxed">
          This is the foundation of the Memex Method. Throughout this module, we will take Bush's
          insight and apply it to the system you have been building: plain files, atomic notes,
          links, and maps of content. You have the pieces. Now we will connect them into something
          greater than the sum of its parts.
        </p>
      </section>

      {/* ---- INTERACTIVE QUIZ ---- */}
      <InteractiveQuiz
        questions={[
          {
            prompt: 'What was the key innovation of Bush\'s Memex concept?',
            options: [
              { id: 'storage', label: 'Storing large amounts of data on microfilm', correct: false },
              { id: 'trails', label: 'Creating associative trails linking documents by meaning', correct: true },
              { id: 'search', label: 'Full-text search across documents', correct: false },
            ],
          },
          {
            prompt: 'Why did Bush argue against hierarchical filing systems?',
            options: [
              { id: 'slow', label: 'They were too slow to use', correct: false },
              { id: 'association', label: 'They do not match how the mind works by association', correct: true },
              { id: 'expensive', label: 'They were too expensive to maintain', correct: false },
            ],
          },
          {
            prompt: 'What modern technology most directly descends from Bush\'s associative trails?',
            options: [
              { id: 'email', label: 'Email', correct: false },
              { id: 'hyperlinks', label: 'Hyperlinks and the web', correct: true },
              { id: 'spreadsheets', label: 'Spreadsheets', correct: false },
            ],
          },
        ]}
      />

      {/* ---- FeynmanCheck ---- */}
      <FeynmanCheck
        id="memex-method-L1-feynman"
        prompt="Explain Bush's Memex vision to someone who has never heard of it. Why does it matter for how we organize knowledge today?"
        rubric={[
          'You described the Memex as a device for storing and linking personal knowledge.',
          'You explained associative trails vs. hierarchical filing.',
          'You connected the Memex to modern tools like hyperlinks or note-linking apps.',
          'Your explanation was clear enough for someone with no technical background.',
        ]}
      />

      <footer className="mt-16 pt-8 border-t border-line-soft">
        <div className="flex items-center justify-between">
          <div>
            <p className="text-sm text-ink-tertiary font-ui">
              Lesson 1 of 4 &middot; The Memex Method
            </p>
            <p className="text-sm text-ink-secondary font-ui mt-1">
              Next: Your Memex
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
