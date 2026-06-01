import { motion } from 'framer-motion'
import {
  FeynmanCheck,
  Prompt,
  BreathingDot,
} from '../../../components/widgets'
import { VisualStepExplainer } from '../../../components/visuals'

/**
 * Lesson 3 -- Pendulation
 * Levine's pendulation: moving between activation and calm.
 * The body's natural rhythm of contraction and expansion.
 */

const SAGE = '#4F7A5A'
const AMBER = '#B89466'

export default function Lesson3_Pendulation({
  onComplete,
  learnTerm,
  addJournalEntry,
  savePromptAnswer,
}) {
  return (
    <article className="px-6 py-12 max-w-3xl mx-auto">
      <header className="mb-8 text-center">
        <h1 className="font-ui text-ink-primary text-3xl font-bold mb-2">
          Pendulation
        </h1>
        <p className="font-ui text-ink-secondary text-lg">
          The natural rhythm of contraction and expansion.
        </p>
      </header>

      <div className="bg-surface rounded-gentle border border-line-soft p-4 mb-8 max-w-md mx-auto text-center">
        <p className="font-ui text-sm text-ink-secondary">
          You can stop anytime. The stop button is always available.
        </p>
      </div>

      <section className="my-8 max-w-reading mx-auto">
        <p className="font-reading text-ink-secondary leading-relaxed mb-4">
          Peter Levine observed that healthy nervous systems naturally oscillate between
          states of activation and states of rest. He called this pendulation -- the swing
          between contraction and expansion, between tension and release, between engagement
          and withdrawal. It is the body's natural rhythm, visible in every biological process:
          the heartbeat contracts and releases, the lungs fill and empty, the muscles tense
          and relax. Health is not the absence of activation. Health is the ability to move
          between states fluidly.
        </p>
        <p className="font-reading text-ink-secondary leading-relaxed mb-4">
          In trauma, this pendulation gets stuck. The nervous system may become fixed in a
          state of chronic activation -- always alert, always scanning for danger, never fully
          settling. Or it may become fixed in a state of chronic shutdown -- numb, disconnected,
          flat. In either case, the natural swing has stopped. The system is locked in one
          position.
        </p>
        <p className="font-reading text-ink-secondary leading-relaxed">
          Healing, from this perspective, is not about reaching a permanent state of calm. It
          is about restoring the pendulum's ability to swing. The goal is not to eliminate
          activation but to be able to move through it and return to rest. Not to avoid
          contraction but to trust that expansion will follow.
        </p>
      </section>

      <VisualStepExplainer
        title="Pendulation: the body's natural swing"
        steps={[
          {
            visual: (
              <div className="flex flex-col items-center gap-4 py-6">
                {/* Animated pendulation visual */}
                <div className="relative w-64 h-32">
                  {/* The arc */}
                  <svg viewBox="0 0 260 130" className="w-full h-full absolute inset-0">
                    <path
                      d="M 30 100 Q 130 10 230 100"
                      fill="none"
                      stroke="#E5E7EB"
                      strokeWidth="1.5"
                      strokeDasharray="4 4"
                    />
                  </svg>
                  {/* Left label */}
                  <div className="absolute left-0 bottom-0 text-center" style={{ width: 60 }}>
                    <p className="text-[9px] font-ui font-medium" style={{ color: AMBER }}>
                      Activation
                    </p>
                    <p className="text-[8px] text-ink-tertiary">Contraction</p>
                  </div>
                  {/* Right label */}
                  <div className="absolute right-0 bottom-0 text-center" style={{ width: 60 }}>
                    <p className="text-[9px] font-ui font-medium" style={{ color: SAGE }}>
                      Settling
                    </p>
                    <p className="text-[8px] text-ink-tertiary">Expansion</p>
                  </div>
                  {/* The pendulum dot */}
                  <motion.div
                    className="absolute w-5 h-5 rounded-full"
                    style={{
                      background: `linear-gradient(135deg, ${AMBER}, ${SAGE})`,
                      top: 20,
                    }}
                    animate={{
                      left: ['10%', '85%', '10%'],
                      top: ['75%', '75%', '75%'],
                    }}
                    transition={{
                      duration: 4,
                      repeat: Infinity,
                      ease: 'easeInOut',
                    }}
                  />
                </div>
                <p className="text-xs font-ui text-ink-tertiary text-center max-w-xs">
                  A healthy nervous system moves fluidly between activation and settling.
                  The swing itself is health.
                </p>
              </div>
            ),
            caption:
              'Watch the pendulum move. Activation is not the enemy. Getting stuck is. When the system can swing freely between contraction and expansion, between alertness and rest, that is regulation. That is what healing restores.',
          },
          {
            visual: (
              <div className="flex flex-col items-center gap-4 py-4">
                <div className="grid grid-cols-3 gap-3 max-w-sm">
                  <div className="bg-surface rounded-calm p-2 border border-line-soft text-center">
                    <motion.div
                      className="w-8 h-8 rounded-full mx-auto mb-1"
                      style={{ backgroundColor: `${AMBER}30` }}
                      animate={{ scale: [1, 1.1, 1] }}
                      transition={{ duration: 1.5, repeat: Infinity }}
                    />
                    <p className="text-[10px] font-ui font-medium text-ink-primary">Stuck high</p>
                    <p className="text-[8px] text-ink-tertiary mt-0.5">Always activated</p>
                  </div>
                  <div className="bg-surface rounded-calm p-2 border-2 text-center" style={{ borderColor: SAGE }}>
                    <motion.div
                      className="w-8 h-8 rounded-full mx-auto mb-1"
                      style={{ background: `linear-gradient(135deg, ${AMBER}30, ${SAGE}30)` }}
                      animate={{ scale: [0.9, 1.1, 0.9] }}
                      transition={{ duration: 3, repeat: Infinity, ease: 'easeInOut' }}
                    />
                    <p className="text-[10px] font-ui font-medium text-ink-primary">Pendulating</p>
                    <p className="text-[8px] text-ink-tertiary mt-0.5">Moving freely</p>
                  </div>
                  <div className="bg-surface rounded-calm p-2 border border-line-soft text-center">
                    <div
                      className="w-8 h-8 rounded-full mx-auto mb-1 opacity-40"
                      style={{ backgroundColor: '#9CA3AF' }}
                    />
                    <p className="text-[10px] font-ui font-medium text-ink-primary">Stuck low</p>
                    <p className="text-[8px] text-ink-tertiary mt-0.5">Always shut down</p>
                  </div>
                </div>
              </div>
            ),
            caption:
              'Trauma can lock the system in either direction. Chronic hyperarousal (stuck high) or chronic hypoarousal (stuck low). Pendulation restores the middle -- not as a fixed point, but as a capacity to move between states with fluidity and choice.',
          },
        ]}
      />

      <section className="my-8 max-w-reading mx-auto">
        <p className="font-reading text-ink-secondary leading-relaxed mb-4">
          You can begin to notice pendulation in your own body right now. As you read, notice:
          is there any tension present? Where is it? What happens if you simply notice it
          without trying to change it? Often, just the act of noticing allows a subtle shift.
          The tension may ease slightly. Or it may move. Or it may stay exactly as it is, and
          that is okay too. The noticing itself is the practice.
        </p>
        <p className="font-reading text-ink-secondary leading-relaxed">
          In daily life, pendulation shows up in countless small ways. You feel stressed, then
          take a walk and feel better. You have a hard conversation, then laugh with a friend
          and feel lighter. You encounter something triggering, then pet your dog and feel your
          body settle. These are all pendulation. The swing from hard to soft, from tight to
          open, from activated to settled. Your body already knows how to do this. Trauma work
          is about removing the obstacles that prevent it from happening naturally.
        </p>
      </section>

      <Prompt
        id="pendulation-experience-prompt"
        question="Can you recall a recent moment when you felt your body shift from tension to ease, or from activation to calm? What happened? What allowed the shift? Take your time with this."
        onAnswer={savePromptAnswer}
      />

      <FeynmanCheck
        id="pacing-pendulation-feynman"
        prompt="Explain pendulation to someone who believes that healing means reaching a permanent state of calm. Help them understand why the ability to move between states is more important than staying in one."
        rubric={[
          'You described pendulation as the natural oscillation between activation and rest.',
          'You explained how trauma disrupts this oscillation.',
          'You reframed healing as restoring movement, not eliminating activation.',
          'You offered a concrete example of pendulation in daily life.',
        ]}
      />

      <div className="flex justify-center my-8">
        <BreathingDot size={48} />
      </div>

      <footer className="mt-16 pt-8 border-t border-line-soft">
        <div className="flex items-center justify-between">
          <div>
            <p className="text-sm text-ink-tertiary font-ui">Lesson 3 of 5 &middot; Pacing and Integration</p>
            <p className="text-sm text-ink-secondary font-ui mt-1">Next: Your pace is the right pace</p>
          </div>
          <button onClick={onComplete} className="btn btn-primary">Continue</button>
        </div>
      </footer>
    </article>
  )
}
