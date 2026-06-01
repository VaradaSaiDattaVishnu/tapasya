import { motion } from 'framer-motion'
import {
  FeynmanCheck,
  Prompt,
} from '../../../components/widgets'
import {
  VisualStepExplainer,
} from '../../../components/visuals'

/**
 * Lesson 2 -- Debrief and Review
 * How to reflect on a conversation after it happens.
 * What did you notice? What did you miss? The danger of over-analysis.
 */

export default function Lesson2_DebriefAndReview({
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
          Debrief and Review
        </h1>
        <p className="font-ui text-ink-secondary text-lg">
          The conversation after the conversation -- what you noticed, what you missed.
        </p>
      </header>

      {/* Research text */}
      <section className="my-8 max-w-2xl mx-auto">
        <p className="font-reading text-ink-secondary leading-relaxed mb-4">
          In intelligence tradecraft, the debrief is considered more valuable than the
          meeting itself. What you notice in real time is limited by cognitive load,
          emotional involvement, and attentional capacity. The debrief -- done within
          hours, while details are fresh -- allows you to process what happened with the
          benefit of distance.
        </p>
        <p className="font-reading text-ink-secondary leading-relaxed mb-4">
          The practice is simple. After a conversation that matters, take five minutes to
          replay it mentally and ask yourself three questions: What did I notice? What
          surprised me? What might I have missed? Writing the answers down -- even
          briefly -- strengthens the observation muscle over time.
        </p>
        <p className="font-reading text-ink-secondary leading-relaxed">
          A critical caution: debriefing is not rumination. Rumination loops on emotion
          ("Why did they say that? What does it mean about me?"). Debriefing is
          observational ("They shifted topics when I mentioned the deadline. Their voice
          went quieter. I wonder what that was about."). If your debrief is making you
          anxious rather than curious, stop. You are ruminating, not reviewing.
        </p>
      </section>

      {/* ---- VISUAL EXPLAINER: Debrief Framework ---- */}
      <VisualStepExplainer
        title="The five-minute debrief"
        steps={[
          {
            visual: (
              <div className="flex flex-col items-center gap-3 py-4">
                <div className="space-y-3 w-full max-w-sm">
                  {[
                    { step: '1', label: 'Replay', desc: 'Walk through the conversation in your mind, start to finish' },
                    { step: '2', label: 'Notice', desc: 'What stood out? Tone shifts, pauses, word choices, surprises' },
                    { step: '3', label: 'Gaps', desc: 'What might you have missed? What were you too busy to see?' },
                    { step: '4', label: 'Hypothesize', desc: 'Generate one or two gentle guesses about what was happening' },
                    { step: '5', label: 'Release', desc: 'Write it down, then let it go. Do not loop.' },
                  ].map((item, i) => (
                    <motion.div
                      key={item.step}
                      className="flex items-center gap-3 bg-surface rounded-calm p-3 border border-line-soft"
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: i * 0.3 }}
                    >
                      <div
                        className="w-8 h-8 rounded-full flex items-center justify-center flex-shrink-0"
                        style={{ backgroundColor: 'rgba(79,122,90,0.1)', border: '1.5px solid #4F7A5A' }}
                      >
                        <span className="text-xs font-bold" style={{ color: '#4F7A5A' }}>{item.step}</span>
                      </div>
                      <div>
                        <p className="text-[10px] font-ui font-semibold" style={{ color: '#4F7A5A' }}>{item.label}</p>
                        <p className="text-[10px] font-reading text-ink-tertiary">{item.desc}</p>
                      </div>
                    </motion.div>
                  ))}
                </div>
              </div>
            ),
            caption:
              'Five steps, five minutes. The key discipline is Step 5: write it down, then release. If you find yourself looping back to Step 2 for the third time, you have crossed from debriefing into rumination.',
          },
          {
            visual: (
              <div className="flex flex-col items-center gap-3 py-4">
                <div className="grid grid-cols-2 gap-4 w-full max-w-md">
                  <div className="bg-surface rounded-calm p-4 border-l-4" style={{ borderColor: '#4F7A5A' }}>
                    <p className="text-xs font-ui font-semibold mb-2" style={{ color: '#4F7A5A' }}>Debriefing</p>
                    <ul className="space-y-2">
                      <li className="text-[11px] font-reading text-ink-secondary">"She paused before answering about the timeline"</li>
                      <li className="text-[11px] font-reading text-ink-secondary">"His tone shifted when I mentioned the budget"</li>
                      <li className="text-[11px] font-reading text-ink-secondary">"I wonder what was going on for them"</li>
                    </ul>
                  </div>
                  <div className="bg-surface rounded-calm p-4 border-l-4" style={{ borderColor: '#B89466' }}>
                    <p className="text-xs font-ui font-semibold mb-2" style={{ color: '#B89466' }}>Ruminating</p>
                    <ul className="space-y-2">
                      <li className="text-[11px] font-reading text-ink-secondary">"Why did she look at me like that?"</li>
                      <li className="text-[11px] font-reading text-ink-secondary">"He probably thinks I am incompetent"</li>
                      <li className="text-[11px] font-reading text-ink-secondary">"I should have said something different"</li>
                    </ul>
                  </div>
                </div>
              </div>
            ),
            caption:
              'Debriefing is observational and curious. Ruminating is emotional and self-focused. If your debrief sounds like the right column, pause and come back later -- or let it go entirely.',
          },
        ]}
      />

      {/* ---- PROMPT ---- */}
      <section className="my-10">
        <Prompt
          id="debrief-practice"
          question="Think of a conversation from the past day or two that felt significant. Walk through the five-step debrief: replay, notice, gaps, hypothesize, release. What stood out? What might you have missed? Write one or two observations -- then stop."
          onSave={savePromptAnswer}
        />
      </section>

      {/* ---- FeynmanCheck ---- */}
      <FeynmanCheck
        id="conversation-simulator-debrief-feynman"
        prompt="Explain the difference between debriefing a conversation and ruminating about it. Why does the distinction matter, and how do you catch yourself crossing the line?"
        rubric={[
          'You clearly defined debriefing as observational and time-limited.',
          'You clearly defined rumination as emotional looping.',
          'You gave a practical signal for recognizing the shift.',
          'You described what to do when you catch yourself ruminating.',
        ]}
      />

      {/* ---- Footer ---- */}
      <footer className="mt-16 pt-8 border-t border-line-soft">
        <div className="flex items-center justify-between">
          <div>
            <p className="text-sm text-ink-tertiary font-ui">
              Lesson 2 of 4 &middot; Conversation Simulator
            </p>
            <p className="text-sm text-ink-secondary font-ui mt-1">
              Next: Pattern Recognition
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
