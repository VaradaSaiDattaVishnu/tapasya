import { motion } from 'framer-motion'
import {
  FeynmanCheck,
  ReflectionJournal,
  Prompt,
  BreathingDot,
} from '../../../components/widgets'
import { VisualStepExplainer } from '../../../components/visuals'

/**
 * Lesson 4 -- The First Session
 * What to expect. Questions to ask. You are interviewing them too.
 */

const SAGE = '#4F7A5A'
const AMBER = '#B89466'

export default function Lesson4_FirstSession({
  onComplete,
  learnTerm,
  addJournalEntry,
  savePromptAnswer,
}) {
  return (
    <article className="px-6 py-12 max-w-3xl mx-auto">
      <header className="mb-8 text-center">
        <h1 className="font-ui text-ink-primary text-3xl font-bold mb-2">
          The First Session
        </h1>
        <p className="font-ui text-ink-secondary text-lg">
          You are interviewing them, too.
        </p>
      </header>

      <div className="bg-surface rounded-gentle border border-line-soft p-4 mb-8 max-w-md mx-auto text-center">
        <p className="font-ui text-sm text-ink-secondary">
          You can stop anytime. The stop button is always available.
        </p>
      </div>

      <section className="my-8 max-w-reading mx-auto">
        <p className="font-reading text-ink-secondary leading-relaxed mb-4">
          The first therapy session can feel intimidating, especially if you have never been
          to therapy before or if past experiences with authority figures have been difficult.
          It helps to know what to expect. Most first sessions follow a general structure, even
          though each therapist will have their own style. Knowing the shape of it can reduce
          some of the uncertainty -- and uncertainty is one of the things the traumatized nervous
          system struggles with most.
        </p>
        <p className="font-reading text-ink-secondary leading-relaxed">
          The most important thing to remember is this: the first session is a mutual
          evaluation. The therapist is getting to know you, yes. But you are also getting to
          know them. You are noticing how your body responds in their presence. You are
          sensing whether this feels like a safe enough space. You are allowed to ask questions,
          set limits, and decide that this particular therapist is not the right fit. That is
          not rude. It is self-care.
        </p>
      </section>

      <VisualStepExplainer
        title="What to expect in a first session"
        steps={[
          {
            visual: (
              <div className="flex flex-col items-center gap-3 py-4">
                <div className="space-y-2 max-w-xs w-full">
                  {[
                    { stage: 'Welcome and logistics', desc: 'Paperwork, confidentiality, fees, cancellation policy. The practical foundation.', time: '5-10 min' },
                    { stage: 'Informed consent', desc: 'The therapist explains their approach and your rights. You can ask questions.', time: '5-10 min' },
                    { stage: 'Your story -- at your pace', desc: 'What brings you here? You share only what feels comfortable. Nothing is required.', time: '15-25 min' },
                    { stage: 'Questions and fit', desc: 'Your turn to ask about their training, experience, and approach.', time: '5-10 min' },
                    { stage: 'Next steps', desc: 'Scheduling, frequency, and any immediate coping strategies if needed.', time: '5 min' },
                  ].map((item, i) => (
                    <motion.div
                      key={i}
                      className="flex items-start gap-3 bg-surface rounded-calm px-3 py-2 border border-line-soft"
                      initial={{ opacity: 0, x: -8 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: i * 0.12 }}
                    >
                      <div className="flex-shrink-0 mt-0.5">
                        <div
                          className="w-5 h-5 rounded-full flex items-center justify-center text-[9px] font-ui font-medium"
                          style={{ backgroundColor: `${SAGE}20`, color: SAGE }}
                        >
                          {i + 1}
                        </div>
                      </div>
                      <div className="flex-1">
                        <div className="flex items-center justify-between">
                          <p className="text-xs font-ui font-medium text-ink-primary">{item.stage}</p>
                          <span className="text-[9px] text-ink-tertiary">{item.time}</span>
                        </div>
                        <p className="text-[10px] text-ink-tertiary mt-0.5">{item.desc}</p>
                      </div>
                    </motion.div>
                  ))}
                </div>
              </div>
            ),
            caption:
              'This is a general outline, not a rigid script. Some therapists will spend the entire first session just getting to know you. Others will offer a brief exercise. The pace should always feel comfortable to you.',
          },
          {
            visual: (
              <div className="flex flex-col items-center gap-3 py-4">
                <p className="text-xs font-ui font-medium text-ink-primary mb-1">
                  Questions you can ask
                </p>
                <div className="space-y-2 max-w-xs">
                  {[
                    'What is your specific training in trauma?',
                    'What modalities do you use, and why?',
                    'How do you approach pacing in trauma work?',
                    'Do you receive supervision or consultation?',
                    'Do you offer a sliding scale or reduced rates?',
                    'What does a typical session look like with you?',
                    'How will I know if this is working?',
                  ].map((item, i) => (
                    <motion.div
                      key={i}
                      className="flex items-center gap-3 bg-surface rounded-calm px-3 py-2 border border-line-soft"
                      initial={{ opacity: 0, y: 4 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: i * 0.08 }}
                    >
                      <div className="w-2 h-2 rounded-full flex-shrink-0" style={{ backgroundColor: SAGE }} />
                      <p className="text-xs font-ui text-ink-secondary">{item}</p>
                    </motion.div>
                  ))}
                </div>
              </div>
            ),
            caption:
              'You do not need to ask all of these. Pick the ones that matter most to you. A good therapist will welcome these questions. If they seem uncomfortable being asked about their training or approach, that itself is information.',
          },
        ]}
      />

      <section className="my-8 max-w-reading mx-auto">
        <p className="font-reading text-ink-secondary leading-relaxed mb-4">
          A word about vulnerability. You do not owe your therapist your full story in the
          first session. You do not owe it to them ever, on any timeline but your own. A
          trauma-informed therapist knows this. They will not pressure you to disclose more
          than feels safe. If they do, that is valuable information about whether this is the
          right fit.
        </p>
        <p className="font-reading text-ink-secondary leading-relaxed mb-4">
          Practical matters are worth addressing early. Fees, insurance, sliding scale options,
          cancellation policies, and session frequency are not trivial details -- they are the
          foundation that makes ongoing therapy possible. Financial accessibility remains one
          of the biggest barriers to therapy. If cost is a concern, ask about sliding scale
          rates, training clinics (where supervised graduate students provide therapy at reduced
          cost), community mental health centers, or online platforms that offer lower rates.
        </p>
        <p className="font-reading text-ink-secondary leading-relaxed">
          After the session, check in with yourself. Not just mentally, but somatically. How
          does your body feel? Did you feel seen? Did you feel pushed? Did the space feel safe
          enough -- not perfectly comfortable, but safe enough to return? These body-level
          responses are more reliable indicators of fit than any intellectual analysis.
        </p>
      </section>

      <Prompt
        id="first-session-questions-prompt"
        question="Write three questions you would want to ask a potential therapist. These can be from the list above or entirely your own. What matters most to you?"
        onAnswer={savePromptAnswer}
      />

      <FeynmanCheck
        id="finding-therapist-first-session-feynman"
        prompt="Explain to someone nervous about their first therapy session what to expect and how to approach it as a mutual evaluation, not an audition."
        rubric={[
          'You described the general structure of a first session.',
          'You emphasized that the client is evaluating the therapist too.',
          'You named the permission to set limits and ask questions.',
          'Your tone would ease anxiety, not increase it.',
        ]}
      />

      <section className="my-10">
        <ReflectionJournal
          prompt="What would help you feel safer walking into a first therapy session? What would you need to know, or have, or tell yourself? There is no wrong answer here."
          lessonId="trauma.finding-therapist.first-session"
          onSave={addJournalEntry}
        />
      </section>

      <div className="flex justify-center my-8">
        <BreathingDot size={48} />
      </div>

      <footer className="mt-16 pt-8 border-t border-line-soft">
        <div className="flex items-center justify-between">
          <div>
            <p className="text-sm text-ink-tertiary font-ui">Lesson 4 of 5 &middot; Finding a Therapist</p>
            <p className="text-sm text-ink-secondary font-ui mt-1">Next: Ongoing fit</p>
          </div>
          <button onClick={onComplete} className="btn btn-primary">Continue</button>
        </div>
      </footer>
    </article>
  )
}
