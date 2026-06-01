import { motion } from 'framer-motion'
import {
  FeynmanCheck,
  BreathingDot,
} from '../../../components/widgets'
import { VisualStepExplainer } from '../../../components/visuals'

/**
 * Lesson 2 -- Titration
 * Small doses of difficult material, interspersed with resourcing.
 * The "just enough" principle. BreathingDot practice.
 */

const SAGE = '#4F7A5A'
const AMBER = '#B89466'

export default function Lesson2_Titration({
  onComplete,
  learnTerm,
  addJournalEntry,
  savePromptAnswer,
}) {
  return (
    <article className="px-6 py-12 max-w-3xl mx-auto">
      <header className="mb-8 text-center">
        <h1 className="font-ui text-ink-primary text-3xl font-bold mb-2">
          Titration
        </h1>
        <p className="font-ui text-ink-secondary text-lg">
          Just enough. Not too much. Then rest.
        </p>
      </header>

      <div className="bg-surface rounded-gentle border border-line-soft p-4 mb-8 max-w-md mx-auto text-center">
        <p className="font-ui text-sm text-ink-secondary">
          You can stop anytime. The stop button is always available.
        </p>
      </div>

      <section className="my-8 max-w-reading mx-auto">
        <p className="font-reading text-ink-secondary leading-relaxed mb-4">
          In chemistry, titration is the process of adding a reagent one drop at a time until
          a reaction occurs. The point is precision -- you add just enough, and no more. Peter
          Levine adopted this metaphor for trauma work because it captures something essential:
          the nervous system can only process a small amount of activation at a time. When we
          give it more than it can handle, the system does not heal faster. It shuts down,
          dissociates, or becomes flooded. The art of titration is the art of "just enough."
        </p>
        <p className="font-reading text-ink-secondary leading-relaxed mb-4">
          In practice, titration looks like this: you approach something difficult -- a memory,
          a sensation, a feeling -- and you stay with it only as long as it remains manageable.
          Then you pull back. You resource. You breathe. You ground. You let your system settle.
          Only when it has settled do you approach again, perhaps going a little further this
          time. This back-and-forth between activation and settling is the rhythm of healing.
        </p>
        <p className="font-reading text-ink-secondary leading-relaxed">
          The key insight is this: pulling back is not avoidance. It is the other half of the
          process. A muscle grows not during the lift, but during the rest. The nervous system
          integrates not during activation, but during the settling that follows. Without the
          settling, there is no integration. There is only accumulation.
        </p>
      </section>

      <VisualStepExplainer
        title="The titration cycle"
        steps={[
          {
            visual: (
              <div className="flex flex-col items-center gap-4 py-4">
                <div className="relative w-48 h-48">
                  {/* Circular cycle */}
                  <svg viewBox="0 0 200 200" className="w-full h-full">
                    <motion.circle
                      cx="100" cy="100" r="80"
                      fill="none"
                      stroke={SAGE}
                      strokeWidth="2"
                      strokeDasharray="502"
                      animate={{ strokeDashoffset: [502, 0] }}
                      transition={{ duration: 4, repeat: Infinity, ease: 'linear' }}
                      opacity={0.3}
                    />
                  </svg>
                  {[
                    { label: 'Approach', angle: -90, color: AMBER },
                    { label: 'Touch', angle: -18, color: AMBER },
                    { label: 'Pull back', angle: 54, color: SAGE },
                    { label: 'Resource', angle: 126, color: SAGE },
                    { label: 'Settle', angle: 198, color: SAGE },
                  ].map((item, i) => {
                    const rad = (item.angle * Math.PI) / 180
                    const x = 100 + 80 * Math.cos(rad)
                    const y = 100 + 80 * Math.sin(rad)
                    return (
                      <motion.div
                        key={i}
                        className="absolute flex items-center justify-center"
                        style={{
                          left: `${(x / 200) * 100}%`,
                          top: `${(y / 200) * 100}%`,
                          transform: 'translate(-50%, -50%)',
                        }}
                        initial={{ opacity: 0, scale: 0.8 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ delay: i * 0.3 }}
                      >
                        <div
                          className="px-2 py-1 rounded-full text-[9px] font-ui font-medium whitespace-nowrap"
                          style={{ backgroundColor: `${item.color}20`, color: item.color }}
                        >
                          {item.label}
                        </div>
                      </motion.div>
                    )
                  })}
                </div>
                <p className="text-xs font-ui text-ink-tertiary text-center max-w-xs">
                  Each cycle goes a little deeper. The rhythm is everything.
                </p>
              </div>
            ),
            caption:
              'The cycle is not linear. You approach, touch the activation gently, pull back before it becomes too much, resource yourself, settle, and then -- when you are ready -- approach again. Each cycle builds capacity. Skipping the settling phase is what turns healing into flooding.',
          },
          {
            visual: (
              <div className="flex flex-col items-center gap-3 py-4">
                <p className="text-xs font-ui font-medium text-ink-primary mb-1">
                  Recognizing "just enough"
                </p>
                <div className="space-y-2 max-w-xs">
                  {[
                    { sign: 'You feel something, but can still breathe', type: 'enough' },
                    { sign: 'Activation is present but not overwhelming', type: 'enough' },
                    { sign: 'You can still think and notice what is happening', type: 'enough' },
                    { sign: 'Your breathing has stopped or become very shallow', type: 'too-much' },
                    { sign: 'You feel numb, checked out, or far away', type: 'too-much' },
                    { sign: 'You cannot track what is happening in your body', type: 'too-much' },
                  ].map((item, i) => (
                    <motion.div
                      key={i}
                      className="flex items-center gap-3 bg-surface rounded-calm px-3 py-2 border border-line-soft"
                      initial={{ opacity: 0, x: -8 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: i * 0.1 }}
                    >
                      <div
                        className="w-2 h-2 rounded-full flex-shrink-0"
                        style={{ backgroundColor: item.type === 'enough' ? SAGE : AMBER }}
                      />
                      <p className="text-xs font-ui text-ink-secondary">{item.sign}</p>
                    </motion.div>
                  ))}
                </div>
                <div className="flex items-center gap-4 mt-2 text-[10px] text-ink-tertiary">
                  <div className="flex items-center gap-1">
                    <div className="w-2 h-2 rounded-full" style={{ backgroundColor: SAGE }} />
                    <span>Just enough</span>
                  </div>
                  <div className="flex items-center gap-1">
                    <div className="w-2 h-2 rounded-full" style={{ backgroundColor: AMBER }} />
                    <span>Too much -- time to pull back</span>
                  </div>
                </div>
              </div>
            ),
            caption:
              'Your body knows the difference between "just enough" and "too much." The signals are in your breathing, your ability to stay present, and your sense of agency. When these diminish, it is time to pull back and resource.',
          },
        ]}
      />

      <section className="my-8 max-w-reading mx-auto">
        <p className="font-reading text-ink-secondary leading-relaxed mb-4">
          Resourcing is the other half of titration that often gets overlooked. A resource is
          anything that helps your nervous system return to a sense of safety and calm. It can
          be physical: feeling your feet on the floor, touching something with a pleasant
          texture, splashing cool water on your face. It can be relational: thinking of someone
          who feels safe, remembering a moment of connection. It can be imaginative: a place
          where you feel at ease, real or invented. The BreathingDot below is a resource.
          Let yourself use it.
        </p>
      </section>

      {/* ---- BREATHING DOT PRACTICE ---- */}
      <section className="my-10 text-center">
        <p className="font-ui text-sm text-ink-secondary mb-4">
          Pause here. Breathe with the dot for a few cycles. This is resourcing.
        </p>
        <div className="flex justify-center">
          <BreathingDot size={80} />
        </div>
        <p className="font-ui text-xs text-ink-tertiary mt-4">
          There is no minimum or maximum. Stay as long as feels good.
        </p>
      </section>

      <section className="my-8 max-w-reading mx-auto">
        <p className="font-reading text-ink-secondary leading-relaxed">
          The beauty of titration is that it trusts the process. You do not need to force
          anything. You do not need to go to the hardest place first. You start where you
          can, stay as long as feels manageable, pull back, resource, and repeat. Over time,
          your capacity naturally expands. What once felt overwhelming becomes approachable.
          What once required all your courage becomes a place you can visit and leave freely.
          This is not weakness. This is how the nervous system was designed to heal.
        </p>
      </section>

      <FeynmanCheck
        id="pacing-titration-feynman"
        prompt="Explain the principle of titration to someone who believes they should just push through difficult feelings to get past them. Help them understand why pulling back is not avoidance."
        rubric={[
          'You described titration as small doses with settling in between.',
          'You distinguished pulling back from avoidance.',
          'You named what "just enough" feels like in the body.',
          'You explained why resourcing is essential, not optional.',
        ]}
      />

      <div className="flex justify-center my-8">
        <BreathingDot size={48} />
      </div>

      <footer className="mt-16 pt-8 border-t border-line-soft">
        <div className="flex items-center justify-between">
          <div>
            <p className="text-sm text-ink-tertiary font-ui">Lesson 2 of 5 &middot; Pacing and Integration</p>
            <p className="text-sm text-ink-secondary font-ui mt-1">Next: Pendulation</p>
          </div>
          <button onClick={onComplete} className="btn btn-primary">Continue</button>
        </div>
      </footer>
    </article>
  )
}
