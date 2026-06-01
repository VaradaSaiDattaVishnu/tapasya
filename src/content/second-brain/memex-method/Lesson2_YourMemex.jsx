import { motion } from 'framer-motion'
import {
  FeynmanCheck,
  SortSequence,
} from '../../../components/widgets'
import {
  VisualStepExplainer,
  InteractiveQuiz,
} from '../../../components/visuals'

/**
 * Lesson 2 -- Your Memex
 * Assembling the full personal knowledge pipeline from the tools
 * learned in previous modules: capture, link, review, create.
 */

const SAGE = '#4F7A5A'
const AMBER = '#B89466'
const SLATE = '#5B6F8C'

function PipelineCycleVisual() {
  const stages = [
    { label: 'Capture', desc: 'Daily notes', color: AMBER },
    { label: 'Link', desc: 'Slip-box', color: SAGE },
    { label: 'Review', desc: 'Spaced repetition', color: SLATE },
    { label: 'Create', desc: 'Output', color: SAGE },
  ]

  return (
    <div className="flex flex-col items-center py-4">
      <div className="relative w-56 h-56">
        {stages.map((stage, i) => {
          const angle = ((i * 90) - 90) * (Math.PI / 180)
          const radius = 80
          return (
            <motion.div
              key={stage.label}
              className="absolute flex flex-col items-center"
              style={{
                top: `calc(50% + ${Math.sin(angle) * radius}px - 28px)`,
                left: `calc(50% + ${Math.cos(angle) * radius}px - 32px)`,
              }}
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: i * 0.2, duration: 0.4 }}
            >
              <div
                className="w-16 h-16 rounded-full border-2 flex flex-col items-center justify-center bg-surface"
                style={{ borderColor: stage.color }}
              >
                <span className="font-ui text-xs font-bold" style={{ color: stage.color }}>
                  {stage.label}
                </span>
                <span className="font-ui text-[8px] text-ink-tertiary">{stage.desc}</span>
              </div>
            </motion.div>
          )
        })}
        {/* Center label */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2">
          <p className="font-ui text-[10px] text-ink-tertiary text-center leading-tight">
            Your<br />Memex
          </p>
        </div>
        {/* Curved arrows (simplified as rotating indicator) */}
        <motion.div
          className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-40 h-40 rounded-full border border-dashed"
          style={{ borderColor: `${SLATE}40` }}
          animate={{ rotate: 360 }}
          transition={{ duration: 20, repeat: Infinity, ease: 'linear' }}
        />
      </div>
    </div>
  )
}

export default function Lesson2_YourMemex({
  onComplete,
  learnTerm,
  addJournalEntry,
  savePromptAnswer,
}) {
  return (
    <article className="px-6 py-12 max-w-3xl mx-auto">
      <header className="mb-8 text-center">
        <h1 className="font-ui text-ink-primary text-3xl font-bold mb-2">
          Your Memex
        </h1>
        <p className="font-ui text-ink-secondary text-lg">
          Assembling the knowledge pipeline from pieces you already have.
        </p>
      </header>

      {/* Research text */}
      <section className="my-8 max-w-2xl mx-auto">
        <p className="font-reading text-ink-secondary leading-relaxed mb-4">
          If you have been working through the second-brain pillar, you already have every piece
          of Bush's Memex -- you just have not connected them yet. File-over-app gave you durable
          storage. Atomic notes gave you a unit of thought. The slip-box gave you linking. Notes-to-cards
          gave you review. Daily notes gave you capture. Maps of content gave you navigation. Each module
          was a component. This lesson is the assembly.
        </p>
        <p className="font-reading text-ink-secondary leading-relaxed mb-4">
          Niklas Luhmann, the German sociologist who produced over 70 books and 400 articles using
          his Zettelkasten, described his system as a "communication partner." He did not simply
          store ideas -- he had conversations with his notes. He would write a new note, look for
          where it connected to existing ones, and the act of linking would generate new insights he
          had not anticipated. The system was productive because it was connected.
        </p>
        <p className="font-reading text-ink-secondary leading-relaxed">
          The full pipeline works as a cycle, not a line. You capture a thought. You process it into
          an atomic note. You link it to related notes. You create flashcards for the key ideas. You
          review those cards over time. And when enough linked notes cluster around a theme, you have
          the raw material for something new -- an essay, a project, a decision. The output feeds back
          into new captures, and the cycle continues.
        </p>
      </section>

      {/* ---- VISUAL EXPLAINER: The full system ---- */}
      <VisualStepExplainer
        title="The knowledge cycle"
        steps={[
          {
            visual: <PipelineCycleVisual />,
            caption:
              'Your Memex is a cycle: capture raw thoughts, link them into your web of notes, review key ideas through spaced repetition, and create output from the connections you discover. The output generates new captures.',
          },
          {
            visual: (
              <div className="flex flex-col items-center gap-3 py-4">
                <div className="grid grid-cols-3 gap-3 max-w-md w-full">
                  {[
                    { module: 'File-over-App', role: 'Durable format', color: SAGE },
                    { module: 'Atomic Notes', role: 'Unit of thought', color: SAGE },
                    { module: 'Linking / Slip-box', role: 'Connections', color: SAGE },
                    { module: 'Notes-to-Cards', role: 'Spaced review', color: AMBER },
                    { module: 'Daily Notes', role: 'Capture layer', color: AMBER },
                    { module: 'MOCs', role: 'Navigation maps', color: SLATE },
                  ].map((item, i) => (
                    <motion.div
                      key={item.module}
                      className="bg-surface rounded-calm p-3 border text-center"
                      style={{ borderColor: item.color }}
                      initial={{ opacity: 0, y: 8 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: i * 0.1, duration: 0.3 }}
                    >
                      <p className="font-ui text-[10px] font-semibold" style={{ color: item.color }}>
                        {item.module}
                      </p>
                      <p className="font-ui text-[9px] text-ink-tertiary mt-1">{item.role}</p>
                    </motion.div>
                  ))}
                </div>
              </div>
            ),
            caption:
              'Each previous module built one component of the system. Together they form a complete personal knowledge infrastructure -- your own Memex, built from simple, durable parts.',
          },
          {
            visual: (
              <div className="flex flex-col items-center gap-4 py-4">
                <div className="grid grid-cols-2 gap-6 max-w-sm w-full">
                  <div className="bg-surface rounded-calm p-4 border-2 text-center" style={{ borderColor: AMBER }}>
                    <p className="font-ui text-sm font-semibold" style={{ color: AMBER }}>Disconnected notes</p>
                    <div className="mt-3 space-y-1">
                      <p className="text-xs font-ui text-ink-tertiary">Individual files</p>
                      <p className="text-xs font-ui text-ink-tertiary">No links between them</p>
                      <p className="text-xs font-ui text-ink-tertiary">Hard to find later</p>
                      <p className="text-xs font-ui" style={{ color: AMBER }}>Collection, not system</p>
                    </div>
                  </div>
                  <div className="bg-surface rounded-calm p-4 border-2 text-center" style={{ borderColor: SAGE }}>
                    <p className="font-ui text-sm font-semibold" style={{ color: SAGE }}>Connected Memex</p>
                    <div className="mt-3 space-y-1">
                      <p className="text-xs font-ui text-ink-tertiary">Linked atomic notes</p>
                      <p className="text-xs font-ui text-ink-tertiary">Trails between ideas</p>
                      <p className="text-xs font-ui text-ink-tertiary">Surfaces unexpected connections</p>
                      <p className="text-xs font-ui" style={{ color: SAGE }}>Thinking partner</p>
                    </div>
                  </div>
                </div>
              </div>
            ),
            caption:
              'The difference between a note collection and a Memex is connections. Luhmann\'s Zettelkasten was powerful not because it had many notes, but because every note was linked to others. The links are the thinking.',
          },
        ]}
      />

      {/* ---- SORT SEQUENCE ---- */}
      <section className="my-10">
        <h2 className="font-ui text-ink-primary text-lg font-semibold text-center mb-4">
          Put the knowledge pipeline in order
        </h2>
        <SortSequence
          items={[
            { id: 'capture', label: 'Capture a thought in your daily note' },
            { id: 'atomic', label: 'Process it into an atomic note' },
            { id: 'link', label: 'Link it to related notes in the slip-box' },
            { id: 'card', label: 'Create a flashcard for the key idea' },
            { id: 'review', label: 'Review cards through spaced repetition' },
            { id: 'create', label: 'Create output from clustered connections' },
          ]}
        />
      </section>

      {/* ---- QUIZ ---- */}
      <InteractiveQuiz
        questions={[
          {
            prompt: 'What did Luhmann describe his Zettelkasten as?',
            options: [
              { id: 'archive', label: 'A long-term archive', correct: false },
              { id: 'partner', label: 'A communication partner', correct: true },
              { id: 'database', label: 'A personal database', correct: false },
            ],
          },
          {
            prompt: 'What makes a connected Memex different from a note collection?',
            options: [
              { id: 'more', label: 'Having more notes', correct: false },
              { id: 'links', label: 'Links between notes that surface unexpected connections', correct: true },
              { id: 'folders', label: 'Better folder organization', correct: false },
            ],
          },
          {
            prompt: 'In the knowledge cycle, what follows linking a note to related notes?',
            options: [
              { id: 'delete', label: 'Deleting the daily note', correct: false },
              { id: 'card', label: 'Creating a flashcard for the key idea', correct: true },
              { id: 'publish', label: 'Publishing the note immediately', correct: false },
            ],
          },
        ]}
      />

      {/* ---- FeynmanCheck ---- */}
      <FeynmanCheck
        id="memex-method-L2-feynman"
        prompt="Explain to a friend how capture, linking, review, and creation form a cycle -- not a one-way process. Why does the cycle matter?"
        rubric={[
          'You described each stage of the knowledge pipeline.',
          'You explained why it is a cycle, not a linear process.',
          'You connected the pipeline to tools from previous modules.',
          'You mentioned that connections (not volume) are what make the system valuable.',
        ]}
      />

      <footer className="mt-16 pt-8 border-t border-line-soft">
        <div className="flex items-center justify-between">
          <div>
            <p className="text-sm text-ink-tertiary font-ui">
              Lesson 2 of 4 &middot; The Memex Method
            </p>
            <p className="text-sm text-ink-secondary font-ui mt-1">
              Next: Creative Output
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
