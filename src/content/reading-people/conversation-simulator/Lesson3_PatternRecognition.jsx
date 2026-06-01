import { motion } from 'framer-motion'
import {
  FeynmanCheck,
  DragMatch,
  BranchScenario,
} from '../../../components/widgets'
import {
  VisualStepExplainer,
} from '../../../components/visuals'

/**
 * Lesson 3 -- Pattern Recognition
 * Recurring communication patterns: attachment styles in conversation,
 * approach-avoid dynamics, and how to identify them with care.
 */

export default function Lesson3_PatternRecognition({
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
          Patterns in How People Communicate
        </h1>
        <p className="font-ui text-ink-secondary text-lg">
          Everyone has conversational habits shaped by history. Recognizing patterns
          is not the same as labeling people.
        </p>
      </header>

      {/* Research text */}
      <section className="my-8 max-w-2xl mx-auto">
        <p className="font-reading text-ink-secondary leading-relaxed mb-4">
          Attachment theory (Bowlby, Ainsworth) describes how early relational
          experiences create templates for how we approach closeness and distance
          throughout life. These templates show up clearly in conversation: some
          people move toward connection when stressed (anxious-preoccupied), others
          move away (dismissive-avoidant), and still others oscillate unpredictably
          (fearful-avoidant). Securely attached individuals can flex between closeness
          and independence depending on the situation.
        </p>
        <p className="font-reading text-ink-secondary leading-relaxed mb-4">
          These patterns are not fixed categories. They are tendencies that shift
          depending on context, stress level, and the specific relationship. A person
          who is securely attached with close friends may become avoidant with
          authority figures. The pattern is relational, not characterological.
        </p>
        <p className="font-reading text-ink-secondary leading-relaxed">
          Recognizing these patterns in conversation can help you understand why
          someone suddenly goes quiet, why another person over-shares when anxious,
          or why conflict triggers withdrawal in one person and pursuit in another.
          The goal is not to diagnose people but to widen your understanding of what
          might be happening beneath the surface.
        </p>
      </section>

      {/* ---- VISUAL EXPLAINER ---- */}
      <VisualStepExplainer
        title="Communication patterns in conversation"
        steps={[
          {
            visual: (
              <div className="flex flex-col items-center gap-3 py-4">
                <div className="grid grid-cols-2 gap-3 w-full max-w-md">
                  {[
                    {
                      style: 'Approach',
                      color: '#4F7A5A',
                      signs: ['Seeks reassurance', 'Over-explains', 'Fills silence quickly', 'Checks in frequently'],
                    },
                    {
                      style: 'Avoid',
                      color: '#5B6F8C',
                      signs: ['Keeps topics surface-level', 'Deflects with humor', 'Withdraws under pressure', 'Prefers text over calls'],
                    },
                    {
                      style: 'Oscillate',
                      color: '#B89466',
                      signs: ['Intense then distant', 'Tests boundaries', 'Unpredictable disclosure', 'Mixed signals'],
                    },
                    {
                      style: 'Flexible',
                      color: '#4F7A5A',
                      signs: ['Matches the moment', 'Comfortable with silence', 'Direct about needs', 'Repairs easily'],
                    },
                  ].map((pattern) => (
                    <div
                      key={pattern.style}
                      className="bg-surface rounded-calm p-3 border border-line-soft"
                    >
                      <p className="text-xs font-ui font-semibold mb-2" style={{ color: pattern.color }}>
                        {pattern.style}
                      </p>
                      <ul className="space-y-1">
                        {pattern.signs.map((sign) => (
                          <li key={sign} className="text-[10px] font-reading text-ink-tertiary">
                            {sign}
                          </li>
                        ))}
                      </ul>
                    </div>
                  ))}
                </div>
              </div>
            ),
            caption:
              'Four broad patterns, not four boxes. People shift between these depending on context, stress, and the specific relationship. Notice tendencies, do not assign identities.',
          },
          {
            visual: (
              <div className="flex flex-col items-center gap-4 py-4">
                <div className="bg-surface rounded-calm p-5 border border-line-soft max-w-sm w-full">
                  <p className="font-ui text-xs font-semibold text-ink-primary mb-3 text-center">
                    The approach-avoid dance
                  </p>
                  <div className="flex items-center justify-center gap-3 mb-3">
                    <motion.div
                      className="w-12 h-12 rounded-full flex items-center justify-center"
                      style={{ backgroundColor: 'rgba(79,122,90,0.1)', border: '1.5px solid #4F7A5A' }}
                      animate={{ x: [0, 15, 0] }}
                      transition={{ duration: 3, repeat: Infinity }}
                    >
                      <span className="text-[10px] font-ui font-bold" style={{ color: '#4F7A5A' }}>A</span>
                    </motion.div>
                    <motion.div
                      className="w-12 h-12 rounded-full flex items-center justify-center"
                      style={{ backgroundColor: 'rgba(91,111,140,0.1)', border: '1.5px solid #5B6F8C' }}
                      animate={{ x: [0, -15, 0] }}
                      transition={{ duration: 3, repeat: Infinity }}
                    >
                      <span className="text-[10px] font-ui font-bold" style={{ color: '#5B6F8C' }}>B</span>
                    </motion.div>
                  </div>
                  <p className="text-[10px] font-reading text-ink-tertiary text-center">
                    When one person approaches, the other retreats. When one retreats,
                    the other pursues. This dynamic can lock two people into a cycle
                    neither understands.
                  </p>
                </div>
              </div>
            ),
            caption:
              'The approach-avoid dynamic is one of the most common patterns in close relationships and work teams. Recognizing it can help you step out of the dance.',
          },
        ]}
      />

      {/* ---- DRAG MATCH ---- */}
      <section className="my-10">
        <DragMatch
          id="pattern-matching"
          instruction="Match each conversational behavior to the pattern it most likely reflects."
          pairs={[
            { term: 'Sends multiple follow-up messages when someone has not replied', match: 'Approach pattern' },
            { term: 'Changes subject when conversation gets emotionally deep', match: 'Avoid pattern' },
            { term: 'Shares something vulnerable, then disappears for days', match: 'Oscillating pattern' },
            { term: 'Says "I need some time to think" and comes back with a clear response', match: 'Flexible pattern' },
            { term: 'Makes jokes when others express concern about them', match: 'Avoid pattern' },
            { term: 'Asks "Are you upset with me?" repeatedly', match: 'Approach pattern' },
          ]}
        />
      </section>

      {/* ---- BRANCH SCENARIO ---- */}
      <section className="my-10">
        <BranchScenario
          id="pattern-recognition-scenario"
          scenario='In a team meeting, you notice a colleague who usually speaks up has been quiet for the past three meetings. When you check in afterward, they say "Everything is fine, just busy." But they used to be energetic in these meetings, and "fine" plus withdrawal is a familiar pattern you have seen before.'
          branches={[
            {
              label: 'Name the pattern gently: "I have noticed you have been quieter in meetings lately. I miss your input. Is there anything I can do to make the space more comfortable?"',
              outcome: 'You observed the pattern, named it without diagnosis, and offered support without demand. This respects their autonomy while showing you noticed. They can choose what to share.',
              ethicalScore: 'high',
            },
            {
              label: 'Analyze them: "I think you are avoiding conflict because of how the last project review went."',
              outcome: 'This is projection disguised as pattern recognition. You are assigning a cause based on your theory, not their disclosure. Even if you are right, presenting your hypothesis as fact will feel invasive, not supportive.',
              ethicalScore: 'low',
            },
            {
              label: 'Accept "fine" and move on -- they said they are busy.',
              outcome: 'Sometimes this is the right call. But if you consistently accept surface answers without gentle follow-up, you may be enacting your own avoidant pattern. The question to ask yourself: am I respecting their boundary, or am I avoiding my own discomfort with checking in?',
              ethicalScore: 'medium',
            },
          ]}
        />
      </section>

      {/* ---- FeynmanCheck ---- */}
      <FeynmanCheck
        id="conversation-simulator-patterns-feynman"
        prompt="Explain the difference between recognizing a communication pattern and labeling a person. Use the approach-avoid dynamic as your example. Why is it important to see patterns as contextual rather than fixed?"
        rubric={[
          'You distinguished pattern observation from character judgment.',
          'You explained the approach-avoid dynamic with a concrete example.',
          'You emphasized that patterns are contextual and shift with relationships.',
          'You described the ethical risk of treating a tendency as a permanent trait.',
        ]}
      />

      {/* ---- Footer ---- */}
      <footer className="mt-16 pt-8 border-t border-line-soft">
        <div className="flex items-center justify-between">
          <div>
            <p className="text-sm text-ink-tertiary font-ui">
              Lesson 3 of 4 &middot; Conversation Simulator
            </p>
            <p className="text-sm text-ink-secondary font-ui mt-1">
              Next: Integration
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
