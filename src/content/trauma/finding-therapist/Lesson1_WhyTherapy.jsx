import { motion } from 'framer-motion'
import {
  FeynmanCheck,
  NervousSystemCheckin,
  BreathingDot,
} from '../../../components/widgets'
import { VisualStepExplainer, InteractiveQuiz } from '../../../components/visuals'

/**
 * Lesson 1 -- Why Therapy?
 * Self-help has limits. When professional support makes the difference.
 * NervousSystemCheckin (first lesson of module).
 */

const SAGE = '#4F7A5A'
const AMBER = '#B89466'

export default function Lesson1_WhyTherapy({
  onComplete,
  learnTerm,
  addJournalEntry,
  savePromptAnswer,
}) {
  return (
    <article className="px-6 py-12 max-w-3xl mx-auto">
      <header className="mb-8 text-center">
        <h1 className="font-ui text-ink-primary text-3xl font-bold mb-2">
          Why Therapy?
        </h1>
        <p className="font-ui text-ink-secondary text-lg">
          Self-help has limits. Recognizing them is not failure -- it is wisdom.
        </p>
      </header>

      <div className="bg-surface rounded-gentle border border-line-soft p-4 mb-8 max-w-md mx-auto text-center">
        <p className="font-ui text-sm text-ink-secondary">
          You can stop anytime. The stop button is always available.
        </p>
      </div>

      <section className="my-8">
        <NervousSystemCheckin onComplete={(result) => savePromptAnswer?.('checkin', result)} />
      </section>

      <section className="my-8 max-w-reading mx-auto">
        <p className="font-reading text-ink-secondary leading-relaxed mb-4">
          If you are reading this module, something in you is considering the possibility that
          professional support might be useful. That consideration, by itself, is a significant
          act. For many people -- especially those with trauma histories -- asking for help was
          once dangerous, shameful, or simply unavailable. The fact that you are even exploring
          this idea means something has shifted. Honor that.
        </p>
        <p className="font-reading text-ink-secondary leading-relaxed mb-4">
          Self-directed learning -- books, apps, journaling, somatic practices -- can take you
          a long way. This app exists because we believe in that. But there are places where
          self-help reaches its natural limits. Not because you are doing it wrong, but because
          some aspects of healing require another person. A nervous system that learned danger in
          relationship often needs to learn safety in relationship, too. That is what therapy can
          offer that no book or app can: a living, responsive human presence that meets you where
          you are.
        </p>
        <p className="font-reading text-ink-secondary leading-relaxed">
          Seeking therapy is not a sign that self-help has failed. It is a sign that you have
          learned enough about yourself to know what you need next. That is growth.
        </p>
      </section>

      <VisualStepExplainer
        title="Self-help and professional support"
        steps={[
          {
            visual: (
              <div className="flex flex-col items-center gap-4 py-4">
                <div className="flex items-end gap-1 max-w-sm w-full px-4">
                  {[
                    { label: 'Books & articles', h: 40 },
                    { label: 'Journaling', h: 50 },
                    { label: 'Somatic practices', h: 60 },
                    { label: 'Community', h: 70 },
                    { label: 'Therapy', h: 90 },
                  ].map((item, i) => (
                    <motion.div
                      key={i}
                      className="flex-1 flex flex-col items-center gap-1"
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: i * 0.12 }}
                    >
                      <div
                        className="w-full rounded-t-calm"
                        style={{
                          height: item.h,
                          backgroundColor: i < 4 ? SAGE : AMBER,
                          opacity: 0.3 + (i * 0.15),
                        }}
                      />
                      <p className="text-[8px] font-ui text-ink-tertiary text-center leading-tight">
                        {item.label}
                      </p>
                    </motion.div>
                  ))}
                </div>
                <p className="text-xs font-ui text-ink-tertiary mt-2">
                  These are not ranked. They are complementary layers of support.
                </p>
              </div>
            ),
            caption:
              'Self-help and therapy are not competitors. They are layers of support that work together. Books give you knowledge. Journaling builds self-awareness. Therapy offers relational healing -- the kind that happens when another nervous system is attuned to yours.',
          },
          {
            visual: (
              <div className="flex flex-col items-center gap-3 py-4">
                <p className="text-xs font-ui font-medium text-ink-primary mb-1">
                  Signs it might be time for professional support
                </p>
                <div className="space-y-2 max-w-xs">
                  {[
                    'Persistent dysregulation that self-care does not resolve',
                    'Relationships are repeatedly affected by trauma patterns',
                    'You feel stuck in the same cycles despite understanding them',
                    'Flashbacks, nightmares, or intrusive memories are frequent',
                    'You are isolating more than feels healthy',
                    'The work you are doing alone feels overwhelming or unsafe',
                  ].map((item, i) => (
                    <motion.div
                      key={i}
                      className="flex items-center gap-3 bg-surface rounded-calm px-3 py-2 border border-line-soft"
                      initial={{ opacity: 0, x: -8 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: i * 0.1 }}
                    >
                      <div className="w-2 h-2 rounded-full flex-shrink-0" style={{ backgroundColor: SAGE }} />
                      <p className="text-xs font-ui text-ink-secondary">{item}</p>
                    </motion.div>
                  ))}
                </div>
              </div>
            ),
            caption:
              'If you recognize several of these, it does not mean something is wrong with you. It means your nervous system is asking for a kind of support that requires another person. That is a healthy signal, not a pathological one.',
          },
          {
            visual: (
              <div className="flex flex-col items-center gap-4 py-4">
                <div className="grid grid-cols-2 gap-4 max-w-sm">
                  <div className="bg-surface rounded-calm p-3 border border-line-soft">
                    <p className="text-xs font-ui font-medium text-ink-primary mb-2">Self-help excels at:</p>
                    <div className="space-y-1">
                      {['Psychoeducation', 'Daily practices', 'Self-awareness', 'Pacing control'].map((item, i) => (
                        <div key={i} className="flex items-center gap-2">
                          <div className="w-1.5 h-1.5 rounded-full" style={{ backgroundColor: SAGE }} />
                          <p className="text-[10px] text-ink-tertiary">{item}</p>
                        </div>
                      ))}
                    </div>
                  </div>
                  <div className="bg-surface rounded-calm p-3 border border-line-soft">
                    <p className="text-xs font-ui font-medium text-ink-primary mb-2">Therapy excels at:</p>
                    <div className="space-y-1">
                      {['Relational healing', 'Titrated processing', 'Witnessing', 'Co-regulation'].map((item, i) => (
                        <div key={i} className="flex items-center gap-2">
                          <div className="w-1.5 h-1.5 rounded-full" style={{ backgroundColor: AMBER }} />
                          <p className="text-[10px] text-ink-tertiary">{item}</p>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            ),
            caption:
              'Self-help builds the foundation. Therapy builds the relational bridge. Both matter. Neither replaces the other.',
          },
        ]}
      />

      <section className="my-8 max-w-reading mx-auto">
        <p className="font-reading text-ink-secondary leading-relaxed">
          There is a cultural narrative that says asking for help means you are broken. That is
          not true. Asking for help means you understand that humans heal in connection. We are
          social animals. Our nervous systems are designed to regulate in proximity to other
          regulated nervous systems. A good therapist provides exactly that: a regulated,
          attuned presence that helps your own system learn what safety feels like. This is not
          weakness. It is biology.
        </p>
      </section>

      <InteractiveQuiz
        questions={[
          {
            prompt: 'Seeking therapy is best understood as:',
            options: [
              { id: 'failure', label: 'A sign that self-help has failed', correct: false },
              { id: 'growth', label: 'A sign of growth and self-knowledge', correct: true },
              { id: 'required', label: 'Something everyone must do immediately', correct: false },
            ],
          },
          {
            prompt: 'Why might self-help reach its natural limits with trauma?',
            options: [
              { id: 'useless', label: 'Self-help is generally ineffective', correct: false },
              { id: 'relational', label: 'Some healing requires a safe relational presence', correct: true },
              { id: 'lazy', label: 'People do not try hard enough on their own', correct: false },
            ],
          },
        ]}
      />

      <FeynmanCheck
        id="finding-therapist-why-feynman"
        prompt="Explain to a friend who feels ashamed about considering therapy why seeking professional support is an act of wisdom, not weakness."
        rubric={[
          'You named the cultural narrative that equates help-seeking with failure.',
          'You explained how relational healing differs from self-directed learning.',
          'You framed therapy as complementary to self-help, not a replacement.',
          'Your tone was warm and free of judgment.',
        ]}
      />

      <div className="flex justify-center my-8">
        <BreathingDot size={48} />
      </div>

      <footer className="mt-16 pt-8 border-t border-line-soft">
        <div className="flex items-center justify-between">
          <div>
            <p className="text-sm text-ink-tertiary font-ui">Lesson 1 of 5 &middot; Finding a Therapist</p>
            <p className="text-sm text-ink-secondary font-ui mt-1">Next: Therapy modalities</p>
          </div>
          <button onClick={onComplete} className="btn btn-primary">Continue</button>
        </div>
      </footer>
    </article>
  )
}
