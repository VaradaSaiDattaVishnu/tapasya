import { motion } from 'framer-motion'
import {
  FeynmanCheck,
  BranchScenario,
} from '../../../components/widgets'
import {
  VisualStepExplainer,
  InteractiveQuiz,
} from '../../../components/visuals'

/**
 * Lesson 1 -- Active Scenario
 * Reading cues in real-time conversation: tone shifts, word choice,
 * hesitation, and the layers of communication beneath words.
 */

export default function Lesson1_ActiveScenario({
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
          Reading Between the Lines
        </h1>
        <p className="font-ui text-ink-secondary text-lg">
          What people say is only part of what they communicate.
        </p>
      </header>

      {/* Research text */}
      <section className="my-8 max-w-2xl mx-auto">
        <p className="font-reading text-ink-secondary leading-relaxed mb-4">
          Albert Mehrabian's research (often oversimplified) pointed to something
          genuine: when words and nonverbal signals contradict each other, listeners
          tend to trust the nonverbal. The exact percentages are debatable, but the
          principle holds. In any conversation, meaning is carried on multiple channels
          simultaneously -- the words themselves, the tone and rhythm of delivery, and
          the body language that accompanies them.
        </p>
        <p className="font-reading text-ink-secondary leading-relaxed mb-4">
          Learning to read conversations means training yourself to notice all three
          channels at once. When the channels align, communication is straightforward.
          When they diverge -- someone says "I am fine" in a tight voice while avoiding
          eye contact -- that divergence is the signal worth attending to.
        </p>
        <p className="font-reading text-ink-secondary leading-relaxed">
          This is not about "catching people lying." It is about attending to the full
          message someone is sending, including the parts they may not be conscious of.
          Approaching this with curiosity rather than suspicion is what separates
          understanding from surveillance.
        </p>
      </section>

      {/* ---- VISUAL EXPLAINER: Layers of Communication ---- */}
      <VisualStepExplainer
        title="Three layers of communication"
        steps={[
          {
            visual: (
              <div className="flex flex-col items-center gap-3 py-4">
                <div className="space-y-3 w-full max-w-sm">
                  {[
                    { layer: 'Words', desc: 'The literal content -- what is said', depth: '100%' },
                    { layer: 'Tone', desc: 'Pace, pitch, volume, pauses, rhythm', depth: '75%' },
                    { layer: 'Body', desc: 'Posture, gaze, gesture, proximity', depth: '50%' },
                  ].map((item, i) => (
                    <motion.div
                      key={item.layer}
                      className="bg-surface rounded-calm p-4 border border-line-soft"
                      style={{ opacity: item.depth }}
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: i * 0.3 }}
                    >
                      <div className="flex items-center gap-3">
                        <div
                          className="w-10 h-10 rounded-full flex items-center justify-center flex-shrink-0"
                          style={{
                            backgroundColor: 'rgba(79,122,90,0.1)',
                            border: '1.5px solid #4F7A5A',
                          }}
                        >
                          <span className="text-xs font-bold" style={{ color: '#4F7A5A' }}>
                            {i + 1}
                          </span>
                        </div>
                        <div>
                          <p className="text-sm font-ui font-semibold" style={{ color: '#4F7A5A' }}>
                            {item.layer}
                          </p>
                          <p className="text-[11px] font-reading text-ink-tertiary">{item.desc}</p>
                        </div>
                      </div>
                    </motion.div>
                  ))}
                </div>
              </div>
            ),
            caption:
              'Communication flows on three channels simultaneously. Skilled reading means attending to all three -- and noticing when they tell different stories.',
          },
          {
            visual: (
              <div className="flex flex-col items-center gap-3 py-4">
                <div className="grid grid-cols-2 gap-4 w-full max-w-md">
                  <div className="bg-surface rounded-calm p-4 border-l-4" style={{ borderColor: '#4F7A5A' }}>
                    <p className="text-xs font-ui font-semibold mb-2" style={{ color: '#4F7A5A' }}>Aligned</p>
                    <ul className="space-y-2">
                      <li className="text-[11px] font-reading text-ink-secondary">
                        "I am excited!" -- bright eyes, forward lean, quick speech
                      </li>
                      <li className="text-[11px] font-reading text-ink-secondary">
                        "That is difficult" -- furrowed brow, slower pace, weighted tone
                      </li>
                    </ul>
                  </div>
                  <div className="bg-surface rounded-calm p-4 border-l-4" style={{ borderColor: '#B89466' }}>
                    <p className="text-xs font-ui font-semibold mb-2" style={{ color: '#B89466' }}>Divergent</p>
                    <ul className="space-y-2">
                      <li className="text-[11px] font-reading text-ink-secondary">
                        "I am fine" -- tight jaw, crossed arms, clipped tone
                      </li>
                      <li className="text-[11px] font-reading text-ink-secondary">
                        "Sure, no problem" -- slight hesitation, averted gaze, flat voice
                      </li>
                    </ul>
                  </div>
                </div>
              </div>
            ),
            caption:
              'When all three layers align, the message is clear. When they diverge, something beneath the surface deserves gentle attention -- not interrogation.',
          },
          {
            visual: (
              <div className="flex flex-col items-center gap-4 py-4">
                <div className="bg-surface rounded-calm p-5 border border-line-soft max-w-sm w-full">
                  <p className="font-ui text-xs font-semibold text-ink-primary mb-3 text-center">
                    What to notice in real time
                  </p>
                  <div className="space-y-3">
                    {[
                      { cue: 'Tone shifts', note: 'Voice suddenly tighter, softer, or faster mid-sentence' },
                      { cue: 'Word choice', note: '"Fine" vs "good" vs "great" -- precision matters' },
                      { cue: 'Hesitation', note: 'A pause before answering that was not there before' },
                      { cue: 'Topic deflection', note: 'Changing subject when a certain area is reached' },
                    ].map((item, i) => (
                      <div key={i} className="p-2 rounded-calm" style={{ backgroundColor: 'rgba(79,122,90,0.06)' }}>
                        <p className="text-[10px] font-ui font-semibold" style={{ color: '#4F7A5A' }}>
                          {item.cue}
                        </p>
                        <p className="text-[9px] font-reading text-ink-tertiary mt-0.5">{item.note}</p>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            ),
            caption:
              'These four signals are the most reliable indicators that something is happening beneath the words. Notice them. Do not necessarily act on them -- just notice.',
          },
        ]}
      />

      {/* ---- BRANCH SCENARIO ---- */}
      <section className="my-10">
        <BranchScenario
          id="reading-cues-scenario"
          scenario='You are having lunch with a colleague. You ask, "How is the new project going?" They say "It is going great" -- but their smile does not quite reach their eyes, there is a half-second pause before they answer, and they immediately change the subject to weekend plans.'
          branches={[
            {
              label: 'Notice the divergence, stay curious: "That is good to hear. Is there anything about it that has been tricky?"',
              outcome: 'You acknowledged their words while gently opening space for the fuller story. The open-ended question lets them choose how much to share. This is reading with care -- noticing the signal without forcing disclosure.',
              ethicalScore: 'high',
            },
            {
              label: 'Call out the contradiction: "You say great, but you do not look great. What is really going on?"',
              outcome: 'This is observant but confrontational. Being told your face contradicts your words can feel like being caught, not understood. It puts them on the defensive and violates their right to manage their own disclosure.',
              ethicalScore: 'low',
            },
            {
              label: 'Follow their lead and move to weekend plans.',
              outcome: 'Sometimes respecting someone\'s deflection is the right call -- they may not be ready to talk, and that is their choice. The risk is that you consistently avoid checking in, which can leave people feeling unseen over time. The key: you noticed, and you can return to it later if appropriate.',
              ethicalScore: 'medium',
            },
          ]}
        />
      </section>

      {/* ---- INTERACTIVE QUIZ ---- */}
      <InteractiveQuiz
        questions={[
          {
            prompt: 'When verbal and nonverbal signals diverge, skilled reading means:',
            options: [
              { id: 'confront', label: 'Immediately pointing out the contradiction', correct: false },
              { id: 'notice', label: 'Noticing the divergence and staying curious without forcing disclosure', correct: true },
              { id: 'ignore', label: 'Trusting only the words and ignoring everything else', correct: false },
            ],
          },
          {
            prompt: 'A half-second pause before answering a question most likely signals:',
            options: [
              { id: 'lie', label: 'The person is definitely lying', correct: false },
              { id: 'process', label: 'Something required more processing -- the answer was not automatic', correct: true },
              { id: 'nothing', label: 'Nothing at all -- pauses are meaningless', correct: false },
            ],
          },
          {
            prompt: 'Which approach to reading people separates understanding from surveillance?',
            options: [
              { id: 'curiosity', label: 'Approaching divergent signals with curiosity rather than suspicion', correct: true },
              { id: 'catalog', label: 'Cataloging every micro-signal for later use', correct: false },
              { id: 'expose', label: 'Exposing contradictions to get the truth', correct: false },
            ],
          },
        ]}
      />

      {/* ---- FeynmanCheck ---- */}
      <FeynmanCheck
        id="conversation-simulator-active-scenario-feynman"
        prompt='Explain to someone what it means to "read between the lines" in a conversation. Describe the three layers of communication and give an example of what it looks like when they diverge.'
        rubric={[
          'You described the three channels: words, tone, and body.',
          'You explained what divergence looks like with a concrete example.',
          'You emphasized curiosity over confrontation.',
          'You noted that noticing is different from acting on what you notice.',
        ]}
      />

      {/* ---- Footer ---- */}
      <footer className="mt-16 pt-8 border-t border-line-soft">
        <div className="flex items-center justify-between">
          <div>
            <p className="text-sm text-ink-tertiary font-ui">
              Lesson 1 of 4 &middot; Conversation Simulator
            </p>
            <p className="text-sm text-ink-secondary font-ui mt-1">
              Next: Debrief and Review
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
