import { motion } from 'framer-motion'
import {
  FeynmanCheck,
  DragMatch,
  BreathingDot,
} from '../../../components/widgets'
import { VisualStepExplainer } from '../../../components/visuals'

/**
 * Lesson 2 -- Therapy Modalities
 * Overview of trauma-informed modalities. Top-down vs bottom-up approaches.
 */

const SAGE = '#4F7A5A'
const AMBER = '#B89466'

export default function Lesson2_Modalities({
  onComplete,
  learnTerm,
  addJournalEntry,
  savePromptAnswer,
}) {
  return (
    <article className="px-6 py-12 max-w-3xl mx-auto">
      <header className="mb-8 text-center">
        <h1 className="font-ui text-ink-primary text-3xl font-bold mb-2">
          Therapy Modalities
        </h1>
        <p className="font-ui text-ink-secondary text-lg">
          Different paths, same destination: a nervous system that feels safer.
        </p>
      </header>

      <div className="bg-surface rounded-gentle border border-line-soft p-4 mb-8 max-w-md mx-auto text-center">
        <p className="font-ui text-sm text-ink-secondary">
          You can stop anytime. The stop button is always available.
        </p>
      </div>

      <section className="my-8 max-w-reading mx-auto">
        <p className="font-reading text-ink-secondary leading-relaxed mb-4">
          Not all therapy is the same. Different modalities approach healing from different
          directions, and understanding these differences can help you find the right fit.
          There is no single "best" therapy for trauma. What matters most is the quality of
          the relationship with your therapist and whether the approach feels safe and
          resonant for you. That said, knowing what is available gives you the language to
          ask for what you need.
        </p>
        <p className="font-reading text-ink-secondary leading-relaxed">
          A useful framework is the distinction between top-down and bottom-up approaches.
          Top-down therapies work primarily through cognition -- thoughts, beliefs, narratives.
          Bottom-up therapies work primarily through the body -- sensation, movement, nervous
          system regulation. Many modern trauma therapies integrate both, but understanding
          the distinction helps you know where the emphasis will be.
        </p>
      </section>

      <VisualStepExplainer
        title="Top-down and bottom-up approaches"
        steps={[
          {
            visual: (
              <div className="flex flex-col items-center gap-4 py-4">
                <div className="grid grid-cols-2 gap-4 max-w-sm">
                  <div className="bg-surface rounded-calm p-3 border border-line-soft">
                    <div className="flex items-center gap-2 mb-2">
                      <motion.div
                        className="w-6 h-6 rounded-full flex items-center justify-center"
                        style={{ backgroundColor: SAGE, opacity: 0.2 }}
                        animate={{ y: [0, -3, 0] }}
                        transition={{ duration: 2, repeat: Infinity }}
                      >
                        <span className="text-[8px]" style={{ color: SAGE }}>&#x2193;</span>
                      </motion.div>
                      <p className="text-xs font-ui font-medium text-ink-primary">Top-down</p>
                    </div>
                    <p className="text-[10px] text-ink-tertiary leading-snug">
                      Mind to body. Change thoughts and beliefs to shift emotional and
                      somatic experience.
                    </p>
                  </div>
                  <div className="bg-surface rounded-calm p-3 border border-line-soft">
                    <div className="flex items-center gap-2 mb-2">
                      <motion.div
                        className="w-6 h-6 rounded-full flex items-center justify-center"
                        style={{ backgroundColor: AMBER, opacity: 0.2 }}
                        animate={{ y: [0, 3, 0] }}
                        transition={{ duration: 2, repeat: Infinity }}
                      >
                        <span className="text-[8px]" style={{ color: AMBER }}>&#x2191;</span>
                      </motion.div>
                      <p className="text-xs font-ui font-medium text-ink-primary">Bottom-up</p>
                    </div>
                    <p className="text-[10px] text-ink-tertiary leading-snug">
                      Body to mind. Work with sensation and nervous system to shift
                      emotional experience and cognition.
                    </p>
                  </div>
                </div>
                <p className="text-xs font-ui text-ink-tertiary">
                  Most modern trauma therapies weave both directions together.
                </p>
              </div>
            ),
            caption:
              'Neither direction is superior. Some people respond more to cognitive approaches, others to somatic ones. Your body will often tell you which it needs -- if you listen.',
          },
          {
            visual: (
              <div className="flex flex-col items-center gap-3 py-4">
                <div className="space-y-2 max-w-sm">
                  {[
                    {
                      name: 'EMDR',
                      full: 'Eye Movement Desensitization and Reprocessing',
                      focus: 'Bilateral stimulation to reprocess traumatic memories',
                      direction: 'Integrative',
                    },
                    {
                      name: 'Somatic Experiencing (SE)',
                      full: 'Peter Levine\'s body-based approach',
                      focus: 'Completing thwarted survival responses through the body',
                      direction: 'Bottom-up',
                    },
                    {
                      name: 'IFS',
                      full: 'Internal Family Systems',
                      focus: 'Working with protective "parts" with compassion',
                      direction: 'Integrative',
                    },
                    {
                      name: 'CPT',
                      full: 'Cognitive Processing Therapy',
                      focus: 'Examining stuck beliefs about the trauma',
                      direction: 'Top-down',
                    },
                    {
                      name: 'DBT',
                      full: 'Dialectical Behavior Therapy',
                      focus: 'Distress tolerance, emotion regulation, interpersonal skills',
                      direction: 'Top-down',
                    },
                    {
                      name: 'Sensorimotor Psychotherapy',
                      full: 'Pat Ogden\'s approach',
                      focus: 'Tracking body patterns and posture for trauma processing',
                      direction: 'Bottom-up',
                    },
                  ].map((item, i) => (
                    <motion.div
                      key={i}
                      className="bg-surface rounded-calm px-3 py-2 border border-line-soft"
                      initial={{ opacity: 0, y: 6 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: i * 0.1 }}
                    >
                      <div className="flex items-center justify-between mb-1">
                        <p className="text-xs font-ui font-medium text-ink-primary">{item.name}</p>
                        <span
                          className="text-[9px] font-ui px-1.5 py-0.5 rounded-full"
                          style={{
                            backgroundColor: item.direction === 'Bottom-up' ? `${AMBER}20` : item.direction === 'Top-down' ? `${SAGE}20` : '#6B728020',
                            color: item.direction === 'Bottom-up' ? AMBER : item.direction === 'Top-down' ? SAGE : '#6B7280',
                          }}
                        >
                          {item.direction}
                        </span>
                      </div>
                      <p className="text-[10px] text-ink-tertiary">{item.focus}</p>
                    </motion.div>
                  ))}
                </div>
              </div>
            ),
            caption:
              'This is not an exhaustive list, and the categories are simplified. Many therapists are trained in multiple modalities and will adapt their approach to what you need. The important thing is that your therapist has specific trauma training, not just general counseling skills.',
          },
        ]}
      />

      <section className="my-8 max-w-reading mx-auto">
        <p className="font-reading text-ink-secondary leading-relaxed mb-4">
          A few notes on choosing. EMDR has a strong evidence base for single-incident trauma
          and is increasingly used for complex trauma as well. The bilateral stimulation --
          often eye movements or tapping -- seems to help the brain reprocess traumatic memories
          so they no longer carry the same charge. Somatic Experiencing, developed by Peter
          Levine, works with the body's incomplete survival responses, gently helping the
          nervous system finish what it started during the traumatic event. IFS, created by
          Richard Schwartz, approaches internal experience as a system of parts, each with its
          own role and history. Many people with trauma find IFS particularly helpful because it
          does not pathologize protective strategies -- it honors them.
        </p>
        <p className="font-reading text-ink-secondary leading-relaxed">
          CPT and DBT are more structured and cognitive in nature. CPT helps you examine and
          shift the beliefs that formed around the trauma -- beliefs like "I am unsafe everywhere"
          or "It was my fault." DBT teaches practical skills for managing intense emotions and
          building interpersonal effectiveness. Both can be powerful, especially when combined
          with body-based work. There is no wrong door. What matters is that you feel safe enough
          with your therapist to do the work.
        </p>
      </section>

      {/* ---- DRAG MATCH ---- */}
      <section className="my-10">
        <h2 className="font-ui text-ink-primary text-lg font-semibold text-center mb-2">
          Match the modality to its focus
        </h2>
        <p className="font-ui text-xs text-ink-tertiary text-center mb-6">
          Drag each modality to its primary focus area
        </p>
        <DragMatch
          id="modalities-drag-match"
          pairs={[
            { left: 'EMDR', right: 'Reprocessing traumatic memories with bilateral stimulation' },
            { left: 'Somatic Experiencing', right: 'Completing thwarted survival responses through the body' },
            { left: 'IFS', right: 'Working with protective parts with compassion' },
            { left: 'CPT', right: 'Examining stuck beliefs about the trauma' },
            { left: 'DBT', right: 'Distress tolerance and emotion regulation skills' },
          ]}
        />
      </section>

      <FeynmanCheck
        id="finding-therapist-modalities-feynman"
        prompt="Explain the difference between top-down and bottom-up therapy approaches to someone considering therapy for the first time. Help them understand why both matter."
        rubric={[
          'You explained top-down as working through thoughts and beliefs.',
          'You explained bottom-up as working through the body and nervous system.',
          'You conveyed that neither is superior -- fit matters most.',
          'Your explanation would help someone feel less overwhelmed about choosing.',
        ]}
      />

      <div className="flex justify-center my-8">
        <BreathingDot size={48} />
      </div>

      <footer className="mt-16 pt-8 border-t border-line-soft">
        <div className="flex items-center justify-between">
          <div>
            <p className="text-sm text-ink-tertiary font-ui">Lesson 2 of 5 &middot; Finding a Therapist</p>
            <p className="text-sm text-ink-secondary font-ui mt-1">Next: Green and amber flags</p>
          </div>
          <button onClick={onComplete} className="btn btn-primary">Continue</button>
        </div>
      </footer>
    </article>
  )
}
