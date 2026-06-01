import { motion } from 'framer-motion'
import {
  FeynmanCheck,
  ReflectionJournal,
  Prompt,
} from '../../../components/widgets'
import {
  VisualStepExplainer,
} from '../../../components/visuals'

/**
 * Lesson 4 -- Reflection
 * Integrating cultural awareness into all people-reading skills.
 * Humility: you will always be learning.
 */

export default function Lesson4_Reflection({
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
          The Humility to Keep Learning
        </h1>
        <p className="font-ui text-ink-secondary text-lg">
          Cultural calibration is not a destination. It is a permanent posture of curiosity.
        </p>
      </header>

      {/* Research text */}
      <section className="my-8 max-w-2xl mx-auto">
        <p className="font-reading text-ink-secondary leading-relaxed mb-4">
          This module has covered display rules, high-context and low-context
          communication, and the projection trap. These frameworks are useful, but
          they can create a new kind of false confidence: "Now I understand cultural
          differences." You do not. No one does, fully. Culture is not a checklist
          to complete but a dimension of human experience that is always more complex
          than any framework can capture.
        </p>
        <p className="font-reading text-ink-secondary leading-relaxed mb-4">
          The concept of cultural humility (Tervalon & Murray-Garcia, 1998) was
          developed precisely for this reason. Cultural competence implies a
          destination: learn enough and you are competent. Cultural humility
          implies a process: you are always learning, always updating, always
          holding your understanding lightly. It requires lifelong commitment
          to self-reflection and to recognizing power imbalances in how cultural
          knowledge is produced and applied.
        </p>
        <p className="font-reading text-ink-secondary leading-relaxed">
          Integrating cultural awareness into your people-reading practice means
          accepting a permanent margin of error. You will misread people. You will
          project your norms. You will make assumptions. The goal is not perfection
          but responsiveness: when you realize you have misread, you correct course
          with grace rather than defensiveness.
        </p>
      </section>

      {/* ---- VISUAL EXPLAINER ---- */}
      <VisualStepExplainer
        title="Cultural competence vs cultural humility"
        steps={[
          {
            visual: (
              <div className="flex flex-col items-center gap-3 py-4">
                <div className="grid grid-cols-2 gap-4 w-full max-w-md">
                  <div className="bg-surface rounded-calm p-4 border-l-4" style={{ borderColor: '#B89466' }}>
                    <p className="text-xs font-ui font-semibold mb-2" style={{ color: '#B89466' }}>Cultural competence</p>
                    <ul className="space-y-2">
                      <li className="text-[10px] font-reading text-ink-secondary">Implies a destination</li>
                      <li className="text-[10px] font-reading text-ink-secondary">"Learn enough and you are done"</li>
                      <li className="text-[10px] font-reading text-ink-secondary">Risk of checklist mentality</li>
                      <li className="text-[10px] font-reading text-ink-secondary">Can create false confidence</li>
                    </ul>
                  </div>
                  <div className="bg-surface rounded-calm p-4 border-l-4" style={{ borderColor: '#4F7A5A' }}>
                    <p className="text-xs font-ui font-semibold mb-2" style={{ color: '#4F7A5A' }}>Cultural humility</p>
                    <ul className="space-y-2">
                      <li className="text-[10px] font-reading text-ink-secondary">Implies a process</li>
                      <li className="text-[10px] font-reading text-ink-secondary">"Always learning, always updating"</li>
                      <li className="text-[10px] font-reading text-ink-secondary">Lifelong self-reflection</li>
                      <li className="text-[10px] font-reading text-ink-secondary">Holds understanding lightly</li>
                    </ul>
                  </div>
                </div>
              </div>
            ),
            caption:
              'Cultural competence is a useful beginning. Cultural humility is the more honest and sustainable practice. You will never be "done" learning about how culture shapes human behavior.',
          },
          {
            visual: (
              <div className="flex flex-col items-center gap-4 py-4">
                <div className="bg-surface rounded-calm p-5 border border-line-soft max-w-sm w-full">
                  <p className="font-ui text-xs font-semibold text-ink-primary mb-3 text-center">
                    Integrating cultural awareness into reading people
                  </p>
                  <div className="space-y-3">
                    {[
                      { skill: 'Micro-expressions', calibration: 'Display rules vary. A flat expression may reflect cultural norms, not emotional absence.' },
                      { skill: 'Conversation reading', calibration: 'Directness is cultural. Indirectness is not evasion.' },
                      { skill: 'Group dynamics', calibration: 'Silence, deference, and turn-taking all have cultural scripts.' },
                      { skill: 'NVC', calibration: '"I feel" statements may be foreign to cultures that emphasize collective over individual experience.' },
                      { skill: 'Mentalization', calibration: 'Your model of someone\'s inner world is always filtered through your own cultural lens.' },
                    ].map((item, i) => (
                      <motion.div
                        key={i}
                        className="p-2 rounded-calm"
                        style={{ backgroundColor: 'rgba(79,122,90,0.06)' }}
                        initial={{ opacity: 0, y: 8 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: i * 0.2 }}
                      >
                        <p className="text-[10px] font-ui font-semibold" style={{ color: '#4F7A5A' }}>{item.skill}</p>
                        <p className="text-[9px] font-reading text-ink-tertiary mt-0.5">{item.calibration}</p>
                      </motion.div>
                    ))}
                  </div>
                </div>
              </div>
            ),
            caption:
              'Every skill in this pillar needs a cultural footnote. The frameworks are tools, not truths. Hold them lightly.',
          },
        ]}
      />

      {/* ---- PROMPT ---- */}
      <section className="my-10">
        <Prompt
          id="cultural-reflection-perspective"
          question="How has this module changed your perspective on reading people? What assumptions did you hold before that you are now questioning? Be specific -- not about what you think you should say, but about what actually shifted."
          onSave={savePromptAnswer}
        />
      </section>

      {/* ---- ReflectionJournal ---- */}
      <section className="my-10">
        <ReflectionJournal
          prompt="Looking back across the entire Reading People pillar: What skills feel most natural to you? Which feel most uncomfortable? Where do you see the greatest risk of misusing what you have learned? What commitments do you want to make about how you will use these skills going forward?"
          lessonId="reading-people.cultural-calibration.reflection"
          onSave={addJournalEntry}
        />
      </section>

      {/* ---- FeynmanCheck ---- */}
      <FeynmanCheck
        id="cultural-calibration-reflection-feynman"
        prompt="Explain cultural humility to someone and why it is a more honest posture than cultural competence. Then describe how cultural awareness should change the way you use every skill in the Reading People pillar."
        rubric={[
          'You distinguished cultural humility from cultural competence.',
          'You described cultural humility as a lifelong process, not a destination.',
          'You connected cultural awareness to at least two specific reading-people skills.',
          'You acknowledged the permanent margin of error in cross-cultural reading.',
        ]}
      />

      {/* ---- Footer ---- */}
      <footer className="mt-16 pt-8 border-t border-line-soft">
        <div className="flex items-center justify-between">
          <div>
            <p className="text-sm text-ink-tertiary font-ui">
              Lesson 4 of 4 &middot; Cultural Calibration
            </p>
            <p className="text-sm text-ink-secondary font-ui mt-1">
              End of Reading People pillar
            </p>
          </div>
          <button onClick={onComplete} className="btn btn-primary">
            Complete
          </button>
        </div>
      </footer>
    </article>
  )
}
