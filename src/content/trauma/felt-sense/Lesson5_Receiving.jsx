import { motion } from 'framer-motion'
import {
  FeynmanCheck,
  ReflectionJournal,
  NervousSystemCheckin,
  BreathingDot,
} from '../../../components/widgets'
import { VisualStepExplainer } from '../../../components/visuals'

/**
 * Lesson 5 -- Receiving
 * Receiving whatever comes without judgment. The felt shift.
 * Protecting the process: not rushing to fix.
 */

const SAGE = '#4F7A5A'
const AMBER = '#B89466'

export default function Lesson5_Receiving({
  onComplete,
  learnTerm,
  addJournalEntry,
  savePromptAnswer,
}) {
  return (
    <article className="px-6 py-12 max-w-3xl mx-auto">
      <header className="mb-8 text-center">
        <h1 className="font-ui text-ink-primary text-3xl font-bold mb-2">
          Receiving
        </h1>
        <p className="font-ui text-ink-secondary text-lg">
          Welcoming what comes, without rushing to fix it.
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
          You have cleared a space, found a felt sense, given it a handle, and asked it gently.
          Now comes the final step of Focusing, and in some ways the most important: receiving.
          Receiving means welcoming whatever comes from the felt sense without judgment, without
          immediately trying to use it, and without rushing to fix anything. It means treating what
          the body offers as a gift, even if it is confusing, partial, or painful.
        </p>
        <p className="font-reading text-ink-secondary leading-relaxed mb-4">
          Gendlin emphasized that receiving is an active stance, not a passive one. It is the
          deliberate choice to stay with what has emerged rather than leaping ahead to action. Our
          habitual response when insight arrives is to immediately try to do something with it:
          make a plan, solve the problem, tell someone. In Focusing, you resist that urge -- at
          least for a moment -- and simply let the new understanding settle. The body needs time
          to integrate what has shifted.
        </p>
        <p className="font-reading text-ink-secondary leading-relaxed">
          This is also where the "felt shift" often becomes most apparent. A felt shift is a
          change in the body -- sometimes dramatic, sometimes barely perceptible -- that signals
          something has moved. It might feel like a deep breath you did not plan. A loosening in
          the chest. A warmth spreading. A sense of "oh, that is what it is." The felt shift is
          not something you make happen. It happens when the body has been heard.
        </p>
      </section>

      <VisualStepExplainer
        title="The felt shift"
        steps={[
          {
            visual: (
              <div className="flex flex-col items-center gap-4 py-4">
                <div className="flex items-center gap-4">
                  <motion.div
                    className="w-20 h-20 rounded-full border-2 flex items-center justify-center"
                    style={{ borderColor: AMBER, backgroundColor: `${AMBER}10` }}
                  >
                    <span className="text-[8px] font-ui text-center px-1" style={{ color: AMBER }}>
                      Before<br />tight, held
                    </span>
                  </motion.div>

                  <motion.div
                    className="flex flex-col items-center"
                    animate={{ x: [0, 3, 0] }}
                    transition={{ duration: 2, repeat: Infinity }}
                  >
                    <span className="text-ink-tertiary">&rarr;</span>
                    <span className="text-[7px] text-ink-tertiary italic">being heard</span>
                  </motion.div>

                  <motion.div
                    className="w-20 h-20 rounded-full border-2 flex items-center justify-center"
                    style={{ borderColor: SAGE, backgroundColor: `${SAGE}10` }}
                    animate={{ scale: [1, 1.06, 1] }}
                    transition={{ duration: 3, repeat: Infinity }}
                  >
                    <span className="text-[8px] font-ui text-center px-1" style={{ color: SAGE }}>
                      After<br />open, released
                    </span>
                  </motion.div>
                </div>
                <p className="text-xs font-ui text-ink-tertiary mt-2 text-center max-w-xs">
                  The felt shift is the body saying: "Yes. That is what I needed you to know."
                </p>
              </div>
            ),
            caption:
              'The felt shift is not always dramatic. Sometimes it is just a slight easing, a tiny sense of relief. But it is always real, and it always comes from the body being attended to with genuine care.',
          },
          {
            visual: (
              <div className="flex flex-col items-center gap-3 py-4">
                <div className="space-y-2 max-w-xs">
                  {[
                    { sign: 'A spontaneous deep breath', quality: 'Release' },
                    { sign: 'Tears that feel relieving, not overwhelming', quality: 'Opening' },
                    { sign: 'A sense of "oh, that is what it is"', quality: 'Clarity' },
                    { sign: 'Warmth or softening in the area of the felt sense', quality: 'Easing' },
                    { sign: 'Feeling lighter, even slightly', quality: 'Movement' },
                    { sign: 'New words or images arriving unexpectedly', quality: 'Emergence' },
                  ].map((item, i) => (
                    <motion.div
                      key={i}
                      className="flex items-center gap-3 bg-surface rounded-calm px-3 py-2 border border-line-soft"
                      initial={{ opacity: 0, x: -8 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: i * 0.1 }}
                    >
                      <div className="w-2 h-2 rounded-full flex-shrink-0" style={{ backgroundColor: SAGE }} />
                      <div className="flex-1">
                        <p className="text-[10px] font-ui text-ink-secondary">{item.sign}</p>
                      </div>
                      <span className="text-[9px] font-ui" style={{ color: SAGE }}>{item.quality}</span>
                    </motion.div>
                  ))}
                </div>
              </div>
            ),
            caption:
              'These are some ways a felt shift can appear. Yours might look different. The important thing is not what it looks like, but that you notice it and welcome it.',
          },
          {
            visual: (
              <div className="flex flex-col items-center gap-4 py-4">
                <div className="bg-surface rounded-calm p-4 border border-line-soft max-w-xs">
                  <p className="text-[10px] font-ui font-medium text-ink-primary mb-3 text-center">
                    Protecting the process
                  </p>
                  <div className="space-y-2">
                    {[
                      { do_not: 'Rush to make a plan', instead: 'Let the insight settle' },
                      { do_not: 'Judge what came up', instead: 'Welcome it as information' },
                      { do_not: 'Demand more answers', instead: 'Appreciate what arrived' },
                      { do_not: 'Tell yourself it is not enough', instead: 'Any movement is enough' },
                    ].map((item, i) => (
                      <motion.div
                        key={i}
                        className="flex items-start gap-2"
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        transition={{ delay: i * 0.15 }}
                      >
                        <div className="flex-1">
                          <p className="text-[9px] font-ui" style={{ color: AMBER }}>
                            Not: {item.do_not}
                          </p>
                          <p className="text-[9px] font-ui" style={{ color: SAGE }}>
                            Instead: {item.instead}
                          </p>
                        </div>
                      </motion.div>
                    ))}
                  </div>
                </div>
              </div>
            ),
            caption:
              'After a Focusing session, the most common mistake is rushing. The insight needs time to integrate. Treat it the way you would treat a seedling -- do not pull it up to check if it is growing.',
          },
        ]}
      />

      <section className="my-8 max-w-reading mx-auto">
        <p className="font-reading text-ink-secondary leading-relaxed mb-4">
          For trauma survivors, receiving can be both the most healing and the most challenging
          part of Focusing. Healing, because many of us have never had the experience of our inner
          life being truly received -- by ourselves or by anyone else. The act of welcoming what
          comes from inside, without judgment, can be profoundly reparative. Challenging, because
          what the body has been holding may include pain, grief, or memories that are difficult to
          be with.
        </p>
        <p className="font-reading text-ink-secondary leading-relaxed">
          If what comes up feels too much, you can always return to clearing a space. You can
          place this beside you, too. Focusing is not a race to the bottom of your pain. It is
          a gentle, iterative process of listening to what the body is ready to share. Some
          sessions produce a dramatic felt shift. Others produce a quiet acknowledgment. Both
          are valuable. Both are Focusing.
        </p>
      </section>

      {/* ---- BREATHING DOT PRACTICE ---- */}
      <section className="my-10 max-w-reading mx-auto">
        <div className="bg-surface rounded-gentle border border-line-soft p-6">
          <h3 className="font-ui text-ink-primary text-lg font-medium mb-4 text-center">
            A moment of receiving
          </h3>
          <p className="font-reading text-ink-secondary leading-relaxed mb-4 text-sm">
            Take a moment with the breathing dot. As you breathe, simply notice what is present
            in your body right now. You do not need to do anything with it. Just notice. And if
            something shifts, welcome it.
          </p>
          <div className="flex justify-center my-6">
            <BreathingDot size={64} />
          </div>
          <p className="font-reading text-ink-tertiary text-xs text-center">
            Whatever you noticed is exactly right.
          </p>
        </div>
      </section>

      <FeynmanCheck
        id="receiving-feynman"
        prompt="Explain receiving to someone who has just learned the other steps of Focusing. Why is it important not to rush past this step? What is a felt shift, and what does it mean when one happens? What if nothing seems to shift?"
        rubric={[
          'You explained receiving as welcoming what comes without judgment or rushing.',
          'You described the felt shift as a body response to being heard.',
          'You noted that not rushing is essential for integration.',
          'You addressed what happens when there is no obvious shift (it is still valid).',
        ]}
      />

      <section className="my-10">
        <ReflectionJournal
          prompt="As you have moved through these lessons on felt sense and Focusing, what has your body's experience been? Have you noticed any moments of the body 'speaking'? Any shifts, however small? And if you have not, that is perfectly fine -- sometimes the body needs more time to trust the process."
          lessonId="trauma.felt-sense.receiving"
          onSave={addJournalEntry}
        />
      </section>

      <div className="flex justify-center my-8">
        <BreathingDot size={48} />
      </div>

      <footer className="mt-16 pt-8 border-t border-line-soft">
        <div className="flex items-center justify-between">
          <div>
            <p className="text-sm text-ink-tertiary font-ui">Lesson 5 of 5 &middot; Felt Sense</p>
            <p className="text-sm text-ink-secondary font-ui mt-1">Module complete</p>
          </div>
          <button onClick={onComplete} className="btn btn-primary">Complete module</button>
        </div>
      </footer>
    </article>
  )
}
