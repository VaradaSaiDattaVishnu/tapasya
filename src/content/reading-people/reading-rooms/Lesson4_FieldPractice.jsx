import { motion } from 'framer-motion'
import {
  FeynmanCheck,
  ReflectionJournal,
  Prompt,
  ObservationScene,
} from '../../../components/widgets'
import {
  VisualStepExplainer,
} from '../../../components/visuals'

/**
 * Lesson 4 -- Field Practice
 * Taking group-reading skills into the real world.
 * Observe a meeting, gathering, or public space.
 */

export default function Lesson4_FieldPractice({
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
          Field Practice
        </h1>
        <p className="font-ui text-ink-secondary text-lg">
          The real learning happens in real rooms. Take what you have learned and observe.
        </p>
      </header>

      {/* Research text */}
      <section className="my-8 max-w-2xl mx-auto">
        <p className="font-reading text-ink-secondary leading-relaxed mb-4">
          Reading about group dynamics and observing group dynamics are different
          skills. The concepts from the previous three lessons -- roles, power,
          silence, space -- are frameworks. They become tools only when you practice
          using them in real settings.
        </p>
        <p className="font-reading text-ink-secondary leading-relaxed mb-4">
          The field practice approach is borrowed from ethnography and naturalist
          observation: go into a group setting with fresh eyes, notice what is
          happening without immediately interpreting, and write down your observations
          while they are still fresh. Over time, patterns will emerge that the
          frameworks help you name.
        </p>
        <p className="font-reading text-ink-secondary leading-relaxed">
          A gentle reminder: you are practicing observation, not surveillance. The
          people in the room are not your subjects. You are building a capacity for
          awareness that serves connection and understanding -- not a dossier. If
          your observations start to feel clinical or detached, step back into
          participation and let the analysis go.
        </p>
      </section>

      {/* ---- VISUAL EXPLAINER ---- */}
      <VisualStepExplainer
        title="The field observation framework"
        steps={[
          {
            visual: (
              <div className="flex flex-col items-center gap-3 py-4">
                <div className="space-y-3 w-full max-w-sm">
                  {[
                    { step: '1', label: 'Enter fresh', desc: 'Set aside assumptions. Pretend you have never seen a group before.' },
                    { step: '2', label: 'Scan', desc: 'Who is present? How are they arranged? What is the energy?' },
                    { step: '3', label: 'Track roles', desc: 'Who initiates? Who maintains? Who withdraws? Who gatekeeps?' },
                    { step: '4', label: 'Read power', desc: 'Who holds influence? Whose ideas get taken up? Who speaks last?' },
                    { step: '5', label: 'Notice silence', desc: 'When does silence happen? What type? How does the group respond?' },
                    { step: '6', label: 'Record', desc: 'Within an hour, write observations. Separate facts from interpretations.' },
                  ].map((item, i) => (
                    <motion.div
                      key={item.step}
                      className="flex items-center gap-3 bg-surface rounded-calm p-3 border border-line-soft"
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: i * 0.2 }}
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
              'Six steps for field observation. The most important: Step 6. If you do not write it down within an hour, the rich details dissolve into vague impressions.',
          },
        ]}
      />

      {/* ---- OBSERVATION SCENE ---- */}
      <section className="my-10">
        <h2 className="font-ui text-ink-primary text-lg font-semibold text-center mb-4">
          Practice: Read the Room
        </h2>
        <ObservationScene
          sceneDescription="A weekly team meeting with seven people. The manager sits at the head of the table. Two senior team members sit on either side of the manager. A new hire sits at the far end, laptop open but not typing. One person is sketching in a notebook and rarely looks up. During a discussion about project priorities, the manager asks for input. Two people respond immediately. The new hire starts to speak but stops when one of the senior members begins talking. After a decision is proposed, everyone looks at the person who has been sketching -- who looks up, nods once, and says 'That works.' The meeting continues."
          duration={45}
          questions={[
            { question: 'How many people are in the meeting?', type: 'factual', answer: 'Seven people.' },
            { question: 'Who likely holds the most informal power, and what signal tells you?', type: 'inferential', answer: 'The person sketching in the notebook -- everyone looked at them for approval before proceeding, despite their minimal participation.' },
            { question: 'What happened when the new hire tried to speak?', type: 'factual', answer: 'They started to speak but stopped when a senior member began talking.' },
            { question: 'What type of group role does the person who everyone looks at seem to play?', type: 'inferential', answer: 'They hold expert or referent power. Their brief nod functioned as a decision-maker role despite not having the formal authority (that belongs to the manager).' },
          ]}
        />
      </section>

      {/* ---- PROMPT ---- */}
      <section className="my-10">
        <Prompt
          id="field-practice-plan"
          question="Choose a real group setting you will attend this week -- a meeting, a class, a family dinner, a gathering of friends. Write down what you plan to observe: Which of the frameworks from this module (roles, power, silence, space) will you focus on? What specific signals will you look for?"
          onSave={savePromptAnswer}
        />
      </section>

      {/* ---- ReflectionJournal ---- */}
      <section className="my-10">
        <ReflectionJournal
          prompt="After completing a field observation (or reflecting on a recent group experience): What did you notice about group dynamics that you would not have seen before this module? What surprised you? Were there moments where your observation felt like it was crossing into surveillance -- and how did you handle that?"
          lessonId="reading-people.reading-rooms.field-practice"
          onSave={addJournalEntry}
        />
      </section>

      {/* ---- FeynmanCheck ---- */}
      <FeynmanCheck
        id="reading-rooms-field-practice-feynman"
        prompt="Walk someone through the field observation framework. Explain how you would observe a meeting using roles, power, and silence as your lenses. Include the ethical boundary between observation and surveillance."
        rubric={[
          'You described the observation framework with practical steps.',
          'You mentioned at least two lenses: roles, power, or silence.',
          'You explained the importance of recording observations promptly.',
          'You articulated the ethical line between attentive observation and surveillance.',
        ]}
      />

      {/* ---- Footer ---- */}
      <footer className="mt-16 pt-8 border-t border-line-soft">
        <div className="flex items-center justify-between">
          <div>
            <p className="text-sm text-ink-tertiary font-ui">
              Lesson 4 of 4 &middot; Reading Rooms
            </p>
            <p className="text-sm text-ink-secondary font-ui mt-1">
              Next module: Cultural Calibration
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
