import { motion } from 'framer-motion'
import {
  FeynmanCheck,
  ReflectionJournal,
  NervousSystemCheckin,
  BreathingDot,
  BranchScenario,
} from '../../../components/widgets'
import { VisualStepExplainer } from '../../../components/visuals'

/**
 * Lesson 2 -- Self-Kindness
 * Treating yourself as you would a close friend.
 * The inner critic voice vs the compassionate voice.
 */

const SAGE = '#4F7A5A'
const AMBER = '#B89466'

export default function Lesson2_SelfKindness({
  onComplete,
  learnTerm,
  addJournalEntry,
  savePromptAnswer,
}) {
  return (
    <article className="px-6 py-12 max-w-3xl mx-auto">
      <header className="mb-8 text-center">
        <h1 className="font-ui text-ink-primary text-3xl font-bold mb-2">
          Self-Kindness
        </h1>
        <p className="font-ui text-ink-secondary text-lg">
          Speaking to yourself the way you would speak to someone you love.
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
          Neff begins with a deceptively simple question: when a close friend comes to you in pain,
          what do you do? Most people soften. They lean in. They speak gently. They do not say,
          "Well, you brought this on yourself." They do not say, "Other people have it worse." They
          offer warmth, presence, and understanding.
        </p>
        <p className="font-reading text-ink-secondary leading-relaxed mb-4">
          Now consider: when you are the one in pain, what happens? For many of us, the voice that
          arrives is not the friend's voice. It is the critic. "You should have known better." "Stop
          being so dramatic." "Just get over it." This inner critic often sounds like it is trying
          to help -- toughening you up, protecting you from future mistakes. But research shows it
          does the opposite. Self-criticism activates the threat system, flooding the body with
          cortisol and adrenaline. It narrows attention, increases shame, and makes recovery harder.
        </p>
        <p className="font-reading text-ink-secondary leading-relaxed">
          Self-kindness is not about silencing the critic. It is about recognizing the critic as a
          protector and then choosing, deliberately, to respond to yourself with warmth instead.
          This is not easy. For people who grew up in environments where their pain was dismissed or
          punished, self-kindness can feel genuinely threatening. It can feel like lowering a shield.
          Go slowly. There is no rush.
        </p>
      </section>

      <VisualStepExplainer
        title="Two voices"
        steps={[
          {
            visual: (
              <div className="flex flex-col items-center gap-4 py-4">
                <div className="grid grid-cols-2 gap-4 max-w-sm">
                  <motion.div
                    className="bg-surface rounded-calm p-3 border-2 text-center"
                    style={{ borderColor: AMBER }}
                    animate={{ opacity: [0.7, 1, 0.7] }}
                    transition={{ duration: 3, repeat: Infinity }}
                  >
                    <p className="text-[10px] font-ui font-medium" style={{ color: AMBER }}>The Critic</p>
                    <p className="text-[9px] text-ink-tertiary mt-2 italic">"You always mess this up."</p>
                    <p className="text-[9px] text-ink-tertiary italic">"What is wrong with you?"</p>
                    <p className="text-[9px] text-ink-tertiary italic">"You should be stronger."</p>
                  </motion.div>
                  <motion.div
                    className="bg-surface rounded-calm p-3 border-2 text-center"
                    style={{ borderColor: SAGE }}
                    animate={{ opacity: [0.7, 1, 0.7] }}
                    transition={{ duration: 3, repeat: Infinity, delay: 1.5 }}
                  >
                    <p className="text-[10px] font-ui font-medium" style={{ color: SAGE }}>The Friend</p>
                    <p className="text-[9px] text-ink-tertiary mt-2 italic">"This is really hard."</p>
                    <p className="text-[9px] text-ink-tertiary italic">"It makes sense you feel this way."</p>
                    <p className="text-[9px] text-ink-tertiary italic">"I am here with you."</p>
                  </motion.div>
                </div>
                <p className="text-xs font-ui text-ink-tertiary mt-2 text-center">
                  Same person, same pain. Two very different responses.
                </p>
              </div>
            ),
            caption:
              'The critic and the friend both respond to your suffering. The critic tries to protect through control. The friend protects through warmth. Self-kindness is learning to access the friend voice deliberately.',
          },
          {
            visual: (
              <div className="flex flex-col items-center gap-3 py-4">
                <div className="space-y-2 max-w-xs">
                  {[
                    { phase: 'Notice', desc: '"I hear the critic speaking"' },
                    { phase: 'Acknowledge', desc: '"This part is trying to protect me"' },
                    { phase: 'Choose', desc: '"What would I say to a friend right now?"' },
                    { phase: 'Offer', desc: 'Speak that warmth to yourself' },
                  ].map((item, i) => (
                    <motion.div
                      key={i}
                      className="flex items-center gap-3 bg-surface rounded-calm px-3 py-2 border border-line-soft"
                      initial={{ opacity: 0, x: -8 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: i * 0.15 }}
                    >
                      <div
                        className="w-6 h-6 rounded-full flex items-center justify-center text-white text-[10px] font-ui flex-shrink-0"
                        style={{ backgroundColor: SAGE }}
                      >
                        {i + 1}
                      </div>
                      <div>
                        <p className="text-xs font-ui font-medium text-ink-primary">{item.phase}</p>
                        <p className="text-[10px] text-ink-tertiary">{item.desc}</p>
                      </div>
                    </motion.div>
                  ))}
                </div>
              </div>
            ),
            caption:
              'Self-kindness is a practice, not a feeling. You do not need to feel kind toward yourself to begin. You begin by choosing the kind words, even if they feel unfamiliar. The feeling follows the practice.',
          },
        ]}
      />

      <section className="my-8 max-w-reading mx-auto">
        <p className="font-reading text-ink-secondary leading-relaxed">
          A note for those of us who find self-kindness triggering: if warmth toward yourself brings
          up tears, resistance, or even anger, that is not a sign you are doing it wrong. It is a
          sign that your system has been living without this for a long time. The tears are not
          weakness. They are your body recognizing something it has needed. Go at whatever pace
          feels safe. Even reading about self-kindness without practicing it yet is a valid step.
        </p>
      </section>

      {/* ---- BRANCH SCENARIO ---- */}
      <section className="my-10">
        <BranchScenario
          id="self-kindness-mistake"
          scenario="You make a significant mistake at work. It is visible to others. Your face flushes. You notice the inner voice starting. What do you do?"
          branches={[
            {
              id: 'critic',
              label: 'I tell myself I should have been more careful and replay what I did wrong',
              feedback:
                'This is the critic responding. It sounds productive -- analyzing the mistake -- but notice the tone. "You should have..." is judgment dressed as learning. The self-kind response would acknowledge the pain first: "That was embarrassing. That hurt." Understanding what happened comes after the warmth, not instead of it.',
            },
            {
              id: 'dismiss',
              label: 'I tell myself it does not matter and push the feeling away',
              feedback:
                'This is suppression, which can look like strength but actually prevents processing. Self-kindness does not dismiss the pain. It says: "This matters to me. It is okay that it matters." Allowing the feeling is part of being kind to yourself.',
            },
            {
              id: 'kind',
              label: 'I pause and acknowledge that this is painful, then remind myself that mistakes are human',
              feedback:
                'This is self-kindness in action. You are not ignoring the mistake or exaggerating it. You are holding it with warmth: "This hurts. Everyone makes mistakes. I can learn from this without punishing myself." Notice how this response creates space for both the feeling and the learning.',
            },
          ]}
          onAnswer={savePromptAnswer}
        />
      </section>

      <FeynmanCheck
        id="self-kindness-feynman"
        prompt="Explain the difference between the inner critic and self-kindness. Why does self-criticism feel productive even when it is not? What does self-kindness actually look like in practice?"
        rubric={[
          'You contrasted the critic and the kind voice clearly.',
          'You explained why self-criticism activates the threat system.',
          'You described self-kindness as a practice, not just a feeling.',
          'Your tone modeled kindness itself.',
        ]}
      />

      <section className="my-10">
        <ReflectionJournal
          prompt="Think of a recent moment when you were hard on yourself. What did the inner critic say? Now, imagine a dear friend came to you with the same situation. What would you say to them? Write both versions."
          lessonId="trauma.self-compassion.self-kindness"
          onSave={addJournalEntry}
        />
      </section>

      <div className="flex justify-center my-8">
        <BreathingDot size={48} />
      </div>

      <footer className="mt-16 pt-8 border-t border-line-soft">
        <div className="flex items-center justify-between">
          <div>
            <p className="text-sm text-ink-tertiary font-ui">Lesson 2 of 5 &middot; Self-Compassion</p>
            <p className="text-sm text-ink-secondary font-ui mt-1">Next: Common humanity</p>
          </div>
          <button onClick={onComplete} className="btn btn-primary">Continue</button>
        </div>
      </footer>
    </article>
  )
}
