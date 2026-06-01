import { motion } from 'framer-motion'
import {
  FeynmanCheck,
} from '../../../components/widgets'
import {
  VisualStepExplainer,
  InteractiveQuiz,
} from '../../../components/visuals'

/**
 * Lesson 1 -- Cultural Context
 * Everything learned so far is culture-dependent. Display rules,
 * cultural scripts, and the variability of "normal."
 */

export default function Lesson1_CulturalContext({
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
          Everything You Have Learned Is Culture-Dependent
        </h1>
        <p className="font-ui text-ink-secondary text-lg">
          Reading people accurately requires knowing that "normal" varies.
        </p>
      </header>

      {/* Research text */}
      <section className="my-8 max-w-2xl mx-auto">
        <p className="font-reading text-ink-secondary leading-relaxed mb-4">
          Paul Ekman's research on facial expressions is often cited as evidence that
          emotions are universal. What is discussed less is his parallel finding on
          display rules -- the cultural norms that dictate when, where, and how emotions
          should be expressed. Japanese participants in Ekman's studies showed the same
          micro-expressions as American participants when watching distressing films
          alone, but masked those expressions when an authority figure was present.
          The feeling was the same. The display was culturally regulated.
        </p>
        <p className="font-reading text-ink-secondary leading-relaxed mb-4">
          This means that every skill in this pillar -- reading micro-expressions,
          interpreting tone, noticing silence, observing group roles -- is calibrated
          to your own cultural default. What reads as "evasive" in one culture may be
          "respectful" in another. What seems "cold" may be "professional." What looks
          like "aggression" may be "passionate engagement." Without cultural calibration,
          you are not reading people -- you are projecting your own norms onto them.
        </p>
        <p className="font-reading text-ink-secondary leading-relaxed">
          This lesson does not aim to make you an expert in every culture. That is
          impossible. The goal is humility: to recognize that your reading is always
          filtered through your own cultural programming, and to build the habit of
          asking "What if this behavior means something different in their context?"
        </p>
      </section>

      {/* ---- VISUAL EXPLAINER ---- */}
      <VisualStepExplainer
        title="Cultural display rules"
        steps={[
          {
            visual: (
              <div className="flex flex-col items-center gap-3 py-4">
                <div className="bg-surface rounded-calm p-5 border border-line-soft max-w-md w-full">
                  <p className="font-ui text-xs font-semibold text-ink-primary mb-3 text-center">
                    Same feeling, different display
                  </p>
                  <div className="space-y-3">
                    {[
                      {
                        feeling: 'Grief',
                        displays: [
                          { culture: 'Some cultures', rule: 'Public wailing and communal mourning expected' },
                          { culture: 'Other cultures', rule: 'Stoic composure and private mourning valued' },
                        ],
                      },
                      {
                        feeling: 'Disagreement',
                        displays: [
                          { culture: 'Some cultures', rule: 'Direct confrontation shows respect for the idea' },
                          { culture: 'Other cultures', rule: 'Indirect hints preserve relational harmony' },
                        ],
                      },
                      {
                        feeling: 'Enthusiasm',
                        displays: [
                          { culture: 'Some cultures', rule: 'Loud, animated expression is authentic and welcome' },
                          { culture: 'Other cultures', rule: 'Restrained appreciation shows depth and seriousness' },
                        ],
                      },
                    ].map((item) => (
                      <div key={item.feeling} className="p-3 rounded-calm" style={{ backgroundColor: 'rgba(79,122,90,0.04)' }}>
                        <p className="text-[10px] font-ui font-semibold mb-1.5" style={{ color: '#4F7A5A' }}>
                          {item.feeling}
                        </p>
                        <div className="grid grid-cols-2 gap-2">
                          {item.displays.map((d, i) => (
                            <div key={i} className="p-1.5 rounded" style={{ backgroundColor: 'rgba(0,0,0,0.02)' }}>
                              <p className="text-[9px] font-ui text-ink-tertiary">{d.culture}</p>
                              <p className="text-[9px] font-reading text-ink-secondary">{d.rule}</p>
                            </div>
                          ))}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            ),
            caption:
              'Display rules are the cultural filter between what a person feels and how they show it. The feeling may be universal. The expression never is.',
          },
          {
            visual: (
              <div className="flex flex-col items-center gap-4 py-4">
                <div className="bg-surface rounded-calm p-5 border border-line-soft max-w-sm w-full">
                  <p className="font-ui text-xs font-semibold text-ink-primary mb-3 text-center">
                    Common misreadings across cultures
                  </p>
                  <div className="space-y-2">
                    {[
                      { misread: '"They are evasive"', alternative: 'They may follow indirect communication norms' },
                      { misread: '"They are cold"', alternative: 'They may reserve warmth for close relationships' },
                      { misread: '"They are aggressive"', alternative: 'They may come from a culture of passionate debate' },
                      { misread: '"They are submissive"', alternative: 'They may value deference to elders or authority' },
                      { misread: '"They are oversharing"', alternative: 'They may come from a high-warmth, open culture' },
                    ].map((item, i) => (
                      <div key={i} className="grid grid-cols-2 gap-2">
                        <div className="p-2 rounded-calm" style={{ backgroundColor: 'rgba(184,148,102,0.06)' }}>
                          <p className="text-[9px] font-reading text-ink-secondary">{item.misread}</p>
                        </div>
                        <div className="p-2 rounded-calm" style={{ backgroundColor: 'rgba(79,122,90,0.06)' }}>
                          <p className="text-[9px] font-reading text-ink-secondary">{item.alternative}</p>
                        </div>
                      </div>
                    ))}
                  </div>
                  <div className="flex justify-center gap-4 mt-2">
                    <p className="text-[8px] font-ui" style={{ color: '#B89466' }}>Your reading</p>
                    <p className="text-[8px] font-ui" style={{ color: '#4F7A5A' }}>Alternative frame</p>
                  </div>
                </div>
              </div>
            ),
            caption:
              'Every judgment you make about someone\'s behavior is filtered through your own cultural defaults. The alternative frame is not always right either -- but considering it prevents false certainty.',
          },
        ]}
      />

      {/* ---- INTERACTIVE QUIZ ---- */}
      <InteractiveQuiz
        questions={[
          {
            prompt: 'Ekman\'s research on display rules showed that:',
            options: [
              { id: 'universal', label: 'Emotional expressions are completely universal across cultures', correct: false },
              { id: 'display', label: 'The underlying feelings may be similar, but cultural rules govern how they are expressed', correct: true },
              { id: 'different', label: 'Different cultures experience entirely different emotions', correct: false },
            ],
          },
          {
            prompt: 'When someone from a different cultural background seems "evasive," the most accurate response is:',
            options: [
              { id: 'lying', label: 'They are probably hiding something', correct: false },
              { id: 'consider', label: 'Consider that indirect communication may be their cultural norm', correct: true },
              { id: 'ignore', label: 'Ignore the behavior entirely', correct: false },
            ],
          },
          {
            prompt: 'The goal of cultural calibration is:',
            options: [
              { id: 'expert', label: 'Becoming an expert in every culture', correct: false },
              { id: 'humility', label: 'Recognizing your own cultural filter and staying curious about alternatives', correct: true },
              { id: 'ignore', label: 'Ignoring cultural differences to treat everyone the same', correct: false },
            ],
          },
        ]}
      />

      {/* ---- FeynmanCheck ---- */}
      <FeynmanCheck
        id="cultural-calibration-context-feynman"
        prompt='Explain to someone what "display rules" are and why they matter for reading people. Give an example of how the same behavior could mean different things in different cultural contexts.'
        rubric={[
          'You defined display rules clearly -- cultural norms governing emotional expression.',
          'You connected this to Ekman\'s research or a similar finding.',
          'You gave a concrete example of the same behavior meaning different things.',
          'You emphasized humility: your reading is always culturally filtered.',
        ]}
      />

      {/* ---- Footer ---- */}
      <footer className="mt-16 pt-8 border-t border-line-soft">
        <div className="flex items-center justify-between">
          <div>
            <p className="text-sm text-ink-tertiary font-ui">
              Lesson 1 of 4 &middot; Cultural Calibration
            </p>
            <p className="text-sm text-ink-secondary font-ui mt-1">
              Next: High-Context vs Low-Context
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
