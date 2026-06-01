import { motion } from 'framer-motion'
import {
  FeynmanCheck,
  ReflectionJournal,
} from '../../../components/widgets'
import {
  VisualStepExplainer,
  InteractiveQuiz,
} from '../../../components/visuals'

/**
 * Lesson 4 -- Reflection
 * Looking back at the entire second-brain pillar.
 * Your system does not need to be perfect -- it needs to be used.
 * The weekly review as maintenance practice.
 */

const SAGE = '#4F7A5A'
const AMBER = '#B89466'
const SLATE = '#5B6F8C'

function WeeklyReviewVisual() {
  const steps = [
    { label: 'Clear inbox', desc: 'Process or discard captured notes', color: AMBER },
    { label: 'Review links', desc: 'Strengthen or prune connections', color: SAGE },
    { label: 'Revisit MOCs', desc: 'Update maps of content', color: SLATE },
    { label: 'Notice clusters', desc: 'See what themes are emerging', color: SAGE },
    { label: 'Set intention', desc: 'Choose one thing to create this week', color: SAGE },
  ]

  return (
    <div className="bg-surface rounded-calm p-5 border border-line-soft max-w-sm mx-auto">
      <p className="font-ui text-xs font-semibold mb-3" style={{ color: SAGE }}>
        Weekly review checklist
      </p>
      {steps.map((step, i) => (
        <motion.div
          key={step.label}
          className="flex items-start gap-3 py-2"
          initial={{ opacity: 0, x: -10 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: i * 0.12, duration: 0.3 }}
        >
          <div
            className="w-6 h-6 rounded border-2 flex items-center justify-center flex-shrink-0 mt-0.5"
            style={{ borderColor: step.color }}
          >
            <span className="font-ui text-[10px] font-bold" style={{ color: step.color }}>
              {i + 1}
            </span>
          </div>
          <div>
            <p className="font-ui text-sm font-semibold text-ink-primary">{step.label}</p>
            <p className="font-ui text-xs text-ink-tertiary">{step.desc}</p>
          </div>
        </motion.div>
      ))}
    </div>
  )
}

export default function Lesson4_Reflection({
  onComplete,
  learnTerm,
  addJournalEntry,
  savePromptAnswer,
}) {
  return (
    <article className="px-6 py-12 max-w-3xl mx-auto">
      <header className="mb-8 text-center">
        <h1 className="font-ui text-ink-primary text-3xl font-bold mb-2">
          Reflection
        </h1>
        <p className="font-ui text-ink-secondary text-lg">
          Your system does not need to be perfect. It needs to be used.
        </p>
      </header>

      {/* Research text */}
      <section className="my-8 max-w-2xl mx-auto">
        <p className="font-reading text-ink-secondary leading-relaxed mb-4">
          You have now seen the full arc of the second-brain pillar: plain files that outlast
          any app, atomic notes that capture one idea cleanly, links that create webs of meaning,
          flashcards that keep ideas alive through spaced repetition, daily notes that capture the
          stream of thought, maps of content that help you navigate, and the Memex Method that
          connects all of these into a creative cycle.
        </p>
        <p className="font-reading text-ink-secondary leading-relaxed mb-4">
          If that sounds like a lot of moving parts, here is the good news: you do not need all
          of them running perfectly to get value. David Allen, creator of the Getting Things Done
          methodology, observed that "your system is only as good as the weakest habit supporting
          it." But he also said that even a partially maintained system is infinitely better than
          no system at all. The goal is not perfection. The goal is a practice you actually return to.
        </p>
        <p className="font-reading text-ink-secondary leading-relaxed">
          The single most important maintenance habit is the weekly review: a short, regular session
          where you clear your inbox, revisit recent connections, and notice what themes are
          emerging. Psychologist K. Anders Ericsson's research on deliberate practice shows that
          short, consistent sessions of reflection produce more growth than sporadic marathons.
          Fifteen minutes once a week will do more for your knowledge system than four hours once
          a month.
        </p>
      </section>

      {/* ---- VISUAL EXPLAINER ---- */}
      <VisualStepExplainer
        title="Keeping your system alive"
        steps={[
          {
            visual: <WeeklyReviewVisual />,
            caption:
              'The weekly review is the heartbeat of your Memex. Five steps, fifteen minutes. Clear the inbox, check connections, update maps, notice what is clustering, and choose one thing to create.',
          },
          {
            visual: (
              <div className="flex flex-col items-center gap-4 py-4">
                <div className="grid grid-cols-2 gap-6 max-w-sm w-full">
                  <div className="bg-surface rounded-calm p-4 border-2 text-center" style={{ borderColor: AMBER }}>
                    <p className="font-ui text-sm font-semibold" style={{ color: AMBER }}>Perfectionist trap</p>
                    <div className="mt-3 space-y-1">
                      <p className="text-xs font-ui text-ink-tertiary">Wait until system is "ready"</p>
                      <p className="text-xs font-ui text-ink-tertiary">Reorganize endlessly</p>
                      <p className="text-xs font-ui text-ink-tertiary">Feel behind</p>
                      <p className="text-xs font-ui" style={{ color: AMBER }}>Never start using it</p>
                    </div>
                  </div>
                  <div className="bg-surface rounded-calm p-4 border-2 text-center" style={{ borderColor: SAGE }}>
                    <p className="font-ui text-sm font-semibold" style={{ color: SAGE }}>Practitioner's way</p>
                    <div className="mt-3 space-y-1">
                      <p className="text-xs font-ui text-ink-tertiary">Start with what you have</p>
                      <p className="text-xs font-ui text-ink-tertiary">Improve through use</p>
                      <p className="text-xs font-ui text-ink-tertiary">Accept messiness</p>
                      <p className="text-xs font-ui" style={{ color: SAGE }}>Create from day one</p>
                    </div>
                  </div>
                </div>
              </div>
            ),
            caption:
              'Perfectionism is the enemy of a working knowledge system. The system improves through use, not through reorganization. A messy system you use daily beats a pristine system you never open.',
          },
          {
            visual: (
              <div className="flex flex-col items-center gap-3 py-4">
                <div className="bg-surface rounded-calm p-5 border border-line-soft max-w-sm w-full">
                  <p className="font-ui text-xs font-semibold mb-3" style={{ color: SAGE }}>
                    The full second-brain pillar
                  </p>
                  {[
                    { module: 'File-over-App', takeaway: 'Own your files in durable formats' },
                    { module: 'Atomic Notes', takeaway: 'One idea per note, in your own words' },
                    { module: 'Linking / Slip-box', takeaway: 'Connect notes by meaning, not category' },
                    { module: 'Notes-to-Cards', takeaway: 'Turn key ideas into spaced-repetition cards' },
                    { module: 'Daily Notes', takeaway: 'Capture the stream, process later' },
                    { module: 'MOCs', takeaway: 'Create navigable maps of your knowledge' },
                    { module: 'Memex Method', takeaway: 'Connect it all into a creative cycle' },
                  ].map((item, i) => (
                    <motion.div
                      key={item.module}
                      className="flex items-start gap-3 py-1.5 border-b border-line-soft last:border-0"
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      transition={{ delay: i * 0.1, duration: 0.3 }}
                    >
                      <span className="font-ui text-[10px] font-semibold w-28 flex-shrink-0" style={{ color: SAGE }}>
                        {item.module}
                      </span>
                      <span className="font-ui text-[10px] text-ink-tertiary">{item.takeaway}</span>
                    </motion.div>
                  ))}
                </div>
              </div>
            ),
            caption:
              'Seven modules, one coherent system. You do not need to master all of them at once. Start with the pieces that feel natural and let the others grow over time.',
          },
        ]}
      />

      {/* Closing thoughts */}
      <section className="my-8 max-w-2xl mx-auto">
        <p className="font-reading text-ink-secondary leading-relaxed mb-4">
          There is something quietly radical about building a personal knowledge system. In a
          world that pushes us to consume more, move faster, and keep up with an endless stream
          of information, choosing to slow down and think carefully about what you know -- and
          what it means -- is an act of intellectual sovereignty. Your Memex is yours. It reflects
          your thinking, your connections, your curiosity. No algorithm curates it. No feed
          interrupts it. It grows at your pace.
        </p>
        <p className="font-reading text-ink-secondary leading-relaxed">
          Be patient with yourself as you build this practice. Some weeks you will capture ten
          notes and link them beautifully. Other weeks you will not open your vault at all. Both
          are fine. The system will be there when you return. It is patient because it is just
          files -- your files, waiting quietly for you.
        </p>
      </section>

      {/* ---- QUIZ ---- */}
      <InteractiveQuiz
        questions={[
          {
            prompt: 'What is the single most important maintenance habit for a knowledge system?',
            options: [
              { id: 'daily', label: 'Daily reorganization of all notes', correct: false },
              { id: 'weekly', label: 'A short weekly review', correct: true },
              { id: 'monthly', label: 'Monthly migration to a new tool', correct: false },
            ],
          },
          {
            prompt: 'According to Ericsson\'s research, which produces more growth?',
            options: [
              { id: 'marathon', label: 'Sporadic four-hour marathon sessions', correct: false },
              { id: 'consistent', label: 'Short, consistent sessions of reflection', correct: true },
              { id: 'none', label: 'Not reviewing at all and trusting memory', correct: false },
            ],
          },
        ]}
      />

      {/* ---- ReflectionJournal ---- */}
      <section className="my-10">
        <ReflectionJournal
          prompt="Take a moment to picture your ideal knowledge system one year from now. What does it look like? How does it feel to use? What have you created from it? There is no right answer -- just let yourself imagine."
          lessonId="second-brain.memex-method.reflection"
          onSave={addJournalEntry}
        />
      </section>

      {/* ---- FeynmanCheck ---- */}
      <FeynmanCheck
        id="memex-method-L4-feynman"
        prompt="Teach the entire Memex Method to someone who has never heard of it. Cover Bush's vision, the knowledge pipeline, creative output, and the weekly review."
        rubric={[
          'You explained Bush\'s original Memex concept and associative trails.',
          'You described the capture-link-review-create pipeline.',
          'You emphasized output over collection.',
          'You mentioned the weekly review as the key maintenance habit.',
        ]}
      />

      <footer className="mt-16 pt-8 border-t border-line-soft">
        <div className="flex items-center justify-between">
          <div>
            <p className="text-sm text-ink-tertiary font-ui">
              Lesson 4 of 4 &middot; The Memex Method
            </p>
            <p className="text-sm text-ink-secondary font-ui mt-1">
              Module complete
            </p>
          </div>
          <button onClick={onComplete} className="btn btn-primary">
            Complete Module
          </button>
        </div>
      </footer>
    </article>
  )
}
