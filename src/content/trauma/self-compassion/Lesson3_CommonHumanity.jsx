import { motion } from 'framer-motion'
import {
  FeynmanCheck,
  NervousSystemCheckin,
  BreathingDot,
  DragMatch,
} from '../../../components/widgets'
import { VisualStepExplainer } from '../../../components/visuals'

/**
 * Lesson 3 -- Common Humanity
 * Suffering is shared, not isolating. The "only me" trap.
 */

const SAGE = '#4F7A5A'
const AMBER = '#B89466'

export default function Lesson3_CommonHumanity({
  onComplete,
  learnTerm,
  addJournalEntry,
  savePromptAnswer,
}) {
  return (
    <article className="px-6 py-12 max-w-3xl mx-auto">
      <header className="mb-8 text-center">
        <h1 className="font-ui text-ink-primary text-3xl font-bold mb-2">
          Common Humanity
        </h1>
        <p className="font-ui text-ink-secondary text-lg">
          Suffering connects us. It does not set us apart.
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
          When we are in pain, one of the most natural and devastating things the mind does is
          convince us that we are alone in it. "No one else feels this way." "Other people handle
          this fine." "There is something uniquely wrong with me." This isolation is not just
          loneliness -- it is a distortion. It takes the universal experience of suffering and
          makes it feel like a personal failing.
        </p>
        <p className="font-reading text-ink-secondary leading-relaxed mb-4">
          Neff calls the second component of self-compassion "common humanity" -- the recognition
          that suffering, imperfection, and difficulty are part of the shared human experience, not
          something that happens to us alone. This is not about minimizing your pain by comparing
          it to others'. It is about dissolving the illusion that your pain separates you from the
          rest of humanity.
        </p>
        <p className="font-reading text-ink-secondary leading-relaxed">
          For those who grew up in environments where their experience was dismissed or invalidated,
          common humanity can feel paradoxical. You may have spent years being told your pain was
          not real, and now someone is saying others share it? The distinction matters: common
          humanity does not diminish your pain. It says your pain is real, and it is also part of
          what connects you to every other person who has ever struggled. You are not broken. You
          are human.
        </p>
      </section>

      <VisualStepExplainer
        title="Isolation vs. connection"
        steps={[
          {
            visual: (
              <div className="flex flex-col items-center gap-6 py-4">
                <div className="flex gap-8 items-center">
                  {/* Isolation */}
                  <div className="flex flex-col items-center gap-2">
                    <motion.div
                      className="w-12 h-12 rounded-full border-2 flex items-center justify-center"
                      style={{ borderColor: AMBER }}
                      animate={{ scale: [1, 0.9, 1] }}
                      transition={{ duration: 3, repeat: Infinity }}
                    >
                      <span className="text-[8px] font-ui" style={{ color: AMBER }}>Me</span>
                    </motion.div>
                    <div className="flex gap-1">
                      {[1, 2, 3, 4].map((i) => (
                        <div key={i} className="w-5 h-5 rounded-full border border-line-soft opacity-30" />
                      ))}
                    </div>
                    <p className="text-[9px] font-ui" style={{ color: AMBER }}>Isolation</p>
                    <p className="text-[8px] text-ink-tertiary">"Only I feel this"</p>
                  </div>

                  {/* Arrow */}
                  <motion.div
                    className="text-ink-tertiary text-lg"
                    animate={{ x: [0, 4, 0] }}
                    transition={{ duration: 2, repeat: Infinity }}
                  >
                    &rarr;
                  </motion.div>

                  {/* Connection */}
                  <div className="flex flex-col items-center gap-2">
                    <div className="flex flex-wrap justify-center gap-1 max-w-[80px]">
                      {[1, 2, 3, 4, 5].map((i) => (
                        <motion.div
                          key={i}
                          className="w-5 h-5 rounded-full border-2 flex items-center justify-center"
                          style={{ borderColor: SAGE }}
                          animate={{ scale: [1, 1.1, 1] }}
                          transition={{ duration: 2, repeat: Infinity, delay: i * 0.2 }}
                        >
                          {i === 3 && <span className="text-[6px] font-ui" style={{ color: SAGE }}>Me</span>}
                        </motion.div>
                      ))}
                    </div>
                    <p className="text-[9px] font-ui" style={{ color: SAGE }}>Common humanity</p>
                    <p className="text-[8px] text-ink-tertiary">"We all feel this"</p>
                  </div>
                </div>
              </div>
            ),
            caption:
              'Isolation puts you outside the circle of human experience. Common humanity places you back inside it. Your suffering is not evidence that something is wrong with you. It is evidence that you are alive.',
          },
          {
            visual: (
              <div className="flex flex-col items-center gap-3 py-4">
                <div className="space-y-2 max-w-xs">
                  {[
                    { trap: '"I am the only one who struggles with this"', truth: 'Struggle is universal, even when invisible' },
                    { trap: '"Everyone else has it figured out"', truth: 'No one has it figured out. Some hide it better' },
                    { trap: '"My pain is too much / not enough"', truth: 'Pain is not a competition. Yours matters' },
                    { trap: '"If people knew, they would leave"', truth: 'Vulnerability often deepens connection' },
                  ].map((item, i) => (
                    <motion.div
                      key={i}
                      className="bg-surface rounded-calm px-3 py-2 border border-line-soft"
                      initial={{ opacity: 0, y: 6 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: i * 0.12 }}
                    >
                      <p className="text-[10px] font-ui" style={{ color: AMBER }}>{item.trap}</p>
                      <p className="text-[10px] font-ui mt-1" style={{ color: SAGE }}>{item.truth}</p>
                    </motion.div>
                  ))}
                </div>
              </div>
            ),
            caption:
              'The "only me" traps are powerful because they feel true. They are the mind\'s way of making sense of pain. But they add a second layer of suffering -- loneliness -- on top of the original hurt.',
          },
        ]}
      />

      <section className="my-8 max-w-reading mx-auto">
        <p className="font-reading text-ink-secondary leading-relaxed">
          Common humanity is especially important in the context of trauma recovery. Trauma often
          creates a profound sense of being different, marked, or permanently altered. The shame
          that accompanies trauma whispers: "This happened because of something wrong with you."
          Common humanity offers a different frame: "What happened to you happens in this world.
          It was not your fault. Others carry similar wounds. You are not alone in this, even when
          it feels that way."
        </p>
      </section>

      {/* ---- DRAG MATCH ---- */}
      <section className="my-10">
        <DragMatch
          id="isolation-vs-humanity"
          instruction="Sort each thought: is it an isolating thought or a common-humanity reframe?"
          pairs={[
            { term: '"Nobody understands what I am going through"', match: 'Isolating thought' },
            { term: '"Many people carry pain they do not show"', match: 'Common-humanity reframe' },
            { term: '"I should be over this by now"', match: 'Isolating thought' },
            { term: '"Healing takes different amounts of time for everyone"', match: 'Common-humanity reframe' },
            { term: '"Other people would handle this better"', match: 'Isolating thought' },
            { term: '"Struggling with hard things is part of being human"', match: 'Common-humanity reframe' },
          ]}
        />
      </section>

      <FeynmanCheck
        id="common-humanity-feynman"
        prompt="Explain common humanity to someone who says 'No one else feels this way -- there must be something wrong with me.' Help them see why isolation is a distortion, without dismissing their pain."
        rubric={[
          'You validated the person\'s pain as real.',
          'You explained how isolation adds a second layer of suffering.',
          'You showed that common humanity connects rather than compares.',
          'Your tone was gentle and not dismissive.',
        ]}
      />

      <div className="flex justify-center my-8">
        <BreathingDot size={48} />
      </div>

      <footer className="mt-16 pt-8 border-t border-line-soft">
        <div className="flex items-center justify-between">
          <div>
            <p className="text-sm text-ink-tertiary font-ui">Lesson 3 of 5 &middot; Self-Compassion</p>
            <p className="text-sm text-ink-secondary font-ui mt-1">Next: Mindfulness</p>
          </div>
          <button onClick={onComplete} className="btn btn-primary">Continue</button>
        </div>
      </footer>
    </article>
  )
}
