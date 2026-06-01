import { motion } from 'framer-motion'
import {
  FeynmanCheck,
  ReflectionJournal,
  BranchScenario,
} from '../../../components/widgets'
import {
  VisualStepExplainer,
} from '../../../components/visuals'

/**
 * Lesson 4 -- Integration
 * Bringing all conversation-reading skills together.
 * Ethics check: are you using these skills with consent and care?
 */

export default function Lesson4_Integration({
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
          Bringing It Together
        </h1>
        <p className="font-ui text-ink-secondary text-lg">
          Skill without ethics is manipulation. Awareness without care is surveillance.
        </p>
      </header>

      {/* Research text */}
      <section className="my-8 max-w-2xl mx-auto">
        <p className="font-reading text-ink-secondary leading-relaxed mb-4">
          You have now practiced reading the layers of communication, debriefing
          conversations, and recognizing recurring patterns. These are genuine skills
          that improve with practice. But skill without an ethical foundation is
          dangerous. The same ability to read someone's hesitation can be used to
          support them or to exploit their vulnerability.
        </p>
        <p className="font-reading text-ink-secondary leading-relaxed mb-4">
          The ethics filter from Module 1 applies here with full force. Before acting
          on what you notice, ask: Am I using this to understand, or to control? Would
          this person be comfortable knowing what I noticed and how I am using it? Am I
          respecting their right to manage their own disclosure?
        </p>
        <p className="font-reading text-ink-secondary leading-relaxed">
          The goal of reading people is not to become a human lie detector or a social
          strategist. It is to become someone who is genuinely present in conversations
          -- who hears the full message, responds to the real need, and treats the
          person across from them as a subject, not an object of analysis.
        </p>
      </section>

      {/* ---- VISUAL EXPLAINER ---- */}
      <VisualStepExplainer
        title="The integration checklist"
        steps={[
          {
            visual: (
              <div className="flex flex-col items-center gap-3 py-4">
                <div className="space-y-3 w-full max-w-sm">
                  {[
                    { check: 'Read', desc: 'Notice the layers: words, tone, body. Register divergence.' },
                    { check: 'Debrief', desc: 'After the conversation, replay and observe without ruminating.' },
                    { check: 'Pattern', desc: 'Recognize recurring dynamics without labeling people.' },
                    { check: 'Ethics', desc: 'Before acting on what you noticed, pass it through the ethics filter.' },
                    { check: 'Respond', desc: 'If you act, act with care -- open questions, not interrogation.' },
                  ].map((item, i) => (
                    <motion.div
                      key={item.check}
                      className="flex items-center gap-3 bg-surface rounded-calm p-3 border border-line-soft"
                      initial={{ opacity: 0, x: -10 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: i * 0.25 }}
                    >
                      <div
                        className="w-8 h-8 rounded-full flex items-center justify-center flex-shrink-0"
                        style={{ backgroundColor: 'rgba(79,122,90,0.1)', border: '1.5px solid #4F7A5A' }}
                      >
                        <span className="text-xs font-bold" style={{ color: '#4F7A5A' }}>{i + 1}</span>
                      </div>
                      <div>
                        <p className="text-[10px] font-ui font-semibold" style={{ color: '#4F7A5A' }}>
                          {item.check}
                        </p>
                        <p className="text-[10px] font-reading text-ink-tertiary">{item.desc}</p>
                      </div>
                    </motion.div>
                  ))}
                </div>
              </div>
            ),
            caption:
              'Five capacities, integrated. The order matters: read first, debrief after, recognize patterns over time, check ethics before responding, and respond with care when you do.',
          },
          {
            visual: (
              <div className="flex flex-col items-center gap-3 py-4">
                <div className="bg-surface rounded-calm p-5 border border-line-soft max-w-sm w-full">
                  <p className="font-ui text-xs font-semibold text-ink-primary mb-3 text-center">
                    The ethics filter for conversation skills
                  </p>
                  <div className="space-y-2">
                    {[
                      'Am I using this to understand, or to control?',
                      'Would they be comfortable knowing what I noticed?',
                      'Am I respecting their right to manage their own disclosure?',
                      'Is my response serving them, or serving my need to be right?',
                    ].map((q, i) => (
                      <div key={i} className="p-2 rounded-calm" style={{ backgroundColor: 'rgba(79,122,90,0.06)' }}>
                        <p className="text-[10px] font-reading text-ink-secondary">{q}</p>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            ),
            caption:
              'Four questions. If any answer is uncomfortable, pause before acting. The skill is not in what you notice -- it is in what you do with what you notice.',
          },
        ]}
      />

      {/* ---- BRANCH SCENARIO ---- */}
      <section className="my-10">
        <BranchScenario
          id="integration-full-scenario"
          scenario={"You are at a friend's birthday dinner. During a toast, you notice the friend's partner tense briefly -- a jaw clench, a micro-pause in their clapping -- when someone mentions the friend's recent promotion. Later, the partner is quieter than usual. You have read the layers (divergence between celebration and tension), and you recognize a possible pattern (competition or insecurity surfacing around achievement). What do you do?"}
          branches={[
            {
              label: 'Notice, file it away, and do nothing. This is not your relationship to navigate.',
              outcome: 'This is often the most ethical choice. You observed something real, but it belongs to their relationship. Acting on it -- especially publicly or without invitation -- would violate boundaries. You can hold awareness without acting on it.',
              ethicalScore: 'high',
            },
            {
              label: 'Pull the partner aside and say "I noticed you seemed uncomfortable during the toast. Are you okay?"',
              outcome: 'This comes from care, but consider: would you want someone to pull you aside at a party and name a reaction you may not have been aware of? It can feel exposing rather than supportive. Context and closeness matter -- this works with a close friend, not an acquaintance.',
              ethicalScore: 'medium',
            },
            {
              label: 'Mention it to your friend later: "I noticed your partner seemed a little off when they mentioned your promotion."',
              outcome: 'This can create problems. You are interpreting someone\'s micro-expressions and reporting your interpretation to their partner. Even with good intentions, this is a form of surveillance shared without consent. It may plant seeds of suspicion based on your reading, not on their reality.',
              ethicalScore: 'low',
            },
          ]}
        />
      </section>

      {/* ---- ReflectionJournal ---- */}
      <section className="my-10">
        <ReflectionJournal
          prompt="How has your awareness of conversations changed since beginning this module? What do you notice now that you did not notice before? Has this awareness ever made you uncomfortable -- and if so, what does that discomfort tell you?"
          lessonId="reading-people.conversation-simulator.integration"
          onSave={addJournalEntry}
        />
      </section>

      {/* ---- FeynmanCheck ---- */}
      <FeynmanCheck
        id="conversation-simulator-integration-feynman"
        prompt="Explain to someone why reading people skillfully requires an ethics filter. Use a specific example where the same observation could lead to a caring response or a manipulative one."
        rubric={[
          'You gave a concrete example of the same observation used two different ways.',
          'You explained why intent alone is not sufficient -- impact matters.',
          'You connected this to the ethics filter questions.',
          'You articulated why awareness without ethics is surveillance.',
        ]}
      />

      {/* ---- Footer ---- */}
      <footer className="mt-16 pt-8 border-t border-line-soft">
        <div className="flex items-center justify-between">
          <div>
            <p className="text-sm text-ink-tertiary font-ui">
              Lesson 4 of 4 &middot; Conversation Simulator
            </p>
            <p className="text-sm text-ink-secondary font-ui mt-1">
              Next module: Reading Rooms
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
