import { motion } from 'framer-motion'
import {
  FeynmanCheck,
  ReflectionJournal,
  BranchScenario,
  BreathingDot,
} from '../../../components/widgets'
import { VisualStepExplainer } from '../../../components/visuals'

/**
 * Lesson 5 -- Ongoing Fit
 * Evaluating fit over time. Rupture and repair. When to stay and when to leave.
 */

const SAGE = '#4F7A5A'
const AMBER = '#B89466'

export default function Lesson5_OngoingFit({
  onComplete,
  learnTerm,
  addJournalEntry,
  savePromptAnswer,
}) {
  return (
    <article className="px-6 py-12 max-w-3xl mx-auto">
      <header className="mb-8 text-center">
        <h1 className="font-ui text-ink-primary text-3xl font-bold mb-2">
          Ongoing Fit
        </h1>
        <p className="font-ui text-ink-secondary text-lg">
          Evaluating the relationship over time. It is okay to try more than one.
        </p>
      </header>

      <div className="bg-surface rounded-gentle border border-line-soft p-4 mb-8 max-w-md mx-auto text-center">
        <p className="font-ui text-sm text-ink-secondary">
          You can stop anytime. The stop button is always available.
        </p>
      </div>

      <section className="my-8 max-w-reading mx-auto">
        <p className="font-reading text-ink-secondary leading-relaxed mb-4">
          Finding a therapist is not a one-time decision. It is an ongoing relationship that
          you evaluate over time. Even a therapist who seemed wonderful in the first session
          may turn out to be less than ideal as the work deepens. And a therapist who felt
          awkward at first may become exactly what you need once trust has developed. The
          question is not "Is this therapist perfect?" The question is "Do I feel safer over
          time in this relationship? Am I growing?"
        </p>
        <p className="font-reading text-ink-secondary leading-relaxed">
          One of the most important concepts in therapeutic relationships is rupture and repair.
          Every relationship has moments of disconnection -- a misunderstanding, a moment where
          the therapist misses the mark, a session that feels off. In healthy relationships,
          these ruptures are followed by repair: the therapist acknowledges the disconnection,
          takes responsibility for their part, and works with you to restore the connection.
          For many people with trauma histories, this experience of rupture and repair is itself
          deeply healing, because it demonstrates something their original relationships may
          never have shown them: that conflict does not have to mean abandonment.
        </p>
      </section>

      <VisualStepExplainer
        title="Evaluating fit over time"
        steps={[
          {
            visual: (
              <div className="flex flex-col items-center gap-4 py-4">
                <div className="grid grid-cols-2 gap-4 max-w-sm">
                  <div className="bg-surface rounded-calm p-3 border border-line-soft">
                    <p className="text-xs font-ui font-medium text-ink-primary mb-2">Signs of good fit:</p>
                    <div className="space-y-1.5">
                      {[
                        'You feel increasingly safe over time',
                        'You can bring up difficult things',
                        'Ruptures get repaired',
                        'You notice change, even if slow',
                        'Your window of tolerance is expanding',
                      ].map((item, i) => (
                        <div key={i} className="flex items-start gap-2">
                          <div className="w-1.5 h-1.5 rounded-full flex-shrink-0 mt-1" style={{ backgroundColor: SAGE }} />
                          <p className="text-[10px] text-ink-tertiary leading-snug">{item}</p>
                        </div>
                      ))}
                    </div>
                  </div>
                  <div className="bg-surface rounded-calm p-3 border border-line-soft">
                    <p className="text-xs font-ui font-medium text-ink-primary mb-2">Signs to reconsider:</p>
                    <div className="space-y-1.5">
                      {[
                        'You consistently dread sessions',
                        'You feel worse over months, not just temporarily',
                        'Ruptures go unaddressed',
                        'You are performing wellness for the therapist',
                        'Your boundaries are not respected',
                      ].map((item, i) => (
                        <div key={i} className="flex items-start gap-2">
                          <div className="w-1.5 h-1.5 rounded-full flex-shrink-0 mt-1" style={{ backgroundColor: AMBER }} />
                          <p className="text-[10px] text-ink-tertiary leading-snug">{item}</p>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            ),
            caption:
              'Therapy is sometimes uncomfortable -- that is part of the work. But there is a difference between the discomfort of growth and the discomfort of an unsafe relationship. Your nervous system knows the difference, even when your mind is unsure.',
          },
          {
            visual: (
              <div className="flex flex-col items-center gap-4 py-4">
                <p className="text-xs font-ui font-medium text-ink-primary">Rupture and repair</p>
                <div className="flex items-center gap-2 max-w-xs">
                  <motion.div
                    className="flex-1 h-2 rounded-full"
                    style={{ backgroundColor: SAGE }}
                    animate={{ opacity: [1, 0.4, 1] }}
                    transition={{ duration: 4, repeat: Infinity, times: [0, 0.3, 1] }}
                  />
                </div>
                <div className="flex items-center gap-4 text-[10px] text-ink-tertiary">
                  <span>Connection</span>
                  <span style={{ color: AMBER }}>Rupture</span>
                  <span style={{ color: SAGE }}>Repair</span>
                </div>
                <div className="max-w-xs">
                  <p className="text-[10px] text-ink-tertiary text-center leading-snug">
                    Healthy relationships are not rupture-free. They are rupture-and-repair
                    relationships. Each successful repair builds deeper trust.
                  </p>
                </div>
              </div>
            ),
            caption:
              'For people whose early relationships were all rupture and no repair, experiencing repair in therapy can be transformative. It rewrites the implicit belief that disconnection is permanent.',
          },
        ]}
      />

      <section className="my-8 max-w-reading mx-auto">
        <p className="font-reading text-ink-secondary leading-relaxed mb-4">
          It is okay to try more than one therapist. This is not disloyalty. It is not
          therapist-shopping. It is finding the right fit for the work you need to do. Some
          people find their person on the first try. Others need three or four consultations
          before something clicks. Both experiences are completely normal. The research is
          clear on this: the single most important predictor of therapeutic success is the
          quality of the therapeutic relationship. Not the modality. Not the therapist's
          credentials. The relationship.
        </p>
        <p className="font-reading text-ink-secondary leading-relaxed">
          If you decide to leave a therapist, you do not owe them a lengthy explanation --
          though discussing it can be valuable if it feels safe. You can simply say, "I
          appreciate our work together, and I have decided to try a different approach." If
          the thought of telling them feels terrifying, that itself might be worth exploring
          -- with a new therapist, or on your own. Fear of disappointing a therapist by
          leaving is often the fawn response at work.
        </p>
      </section>

      {/* ---- BRANCH SCENARIO ---- */}
      <section className="my-10">
        <BranchScenario
          id="rough-session-scenario"
          scenario="You have been seeing your therapist for two months. Today's session felt rough -- they said something that stung, and you left feeling unsettled. You are not sure if it was a therapeutic challenge or a misstep on their part."
          branches={[
            {
              id: 'dismiss',
              label: 'I tell myself I am overreacting and do not bring it up',
              feedback: 'This is a common response, especially for people who learned to minimize their own reactions. But your response to that moment is valuable information. Dismissing it means the rupture stays unrepaired, and unrepaired ruptures accumulate. Your reaction deserves attention.',
            },
            {
              id: 'bring-up',
              label: 'I bring it up at the next session: "Something from last time stayed with me"',
              feedback: 'This takes real courage. By naming what happened, you create an opportunity for repair. How the therapist responds will tell you a great deal. A good therapist will welcome this, thank you for sharing it, and explore what happened together. That process is itself healing.',
            },
            {
              id: 'assess',
              label: 'I sit with it and notice whether this is a pattern or a one-time event',
              feedback: 'This is wise discernment. A single off session does not define a therapeutic relationship. What matters is whether you feel safe enough to bring it up and whether the therapist is capable of repair. Patterns matter more than single moments.',
            },
          ]}
          onAnswer={savePromptAnswer}
        />
      </section>

      <FeynmanCheck
        id="finding-therapist-ongoing-feynman"
        prompt="Explain why rupture and repair in therapy is not a sign of failure but a sign of a healthy therapeutic relationship. Why is it particularly important for people with trauma histories?"
        rubric={[
          'You explained what rupture and repair means in therapy.',
          'You connected it to early relational patterns where rupture was never repaired.',
          'You emphasized that repair builds trust deeper than no-rupture would.',
          'Your tone normalized the messiness of real relationships.',
        ]}
      />

      <section className="my-10">
        <ReflectionJournal
          prompt="What would it mean for you to be in a relationship -- therapeutic or otherwise -- where disconnection was not permanent? Where someone could get it wrong and then make it right? Take a moment to sit with that."
          lessonId="trauma.finding-therapist.ongoing-fit"
          onSave={addJournalEntry}
        />
      </section>

      <div className="flex justify-center my-8">
        <BreathingDot size={48} />
      </div>

      <footer className="mt-16 pt-8 border-t border-line-soft">
        <div className="flex items-center justify-between">
          <div>
            <p className="text-sm text-ink-tertiary font-ui">Lesson 5 of 5 &middot; Finding a Therapist</p>
            <p className="text-sm text-ink-secondary font-ui mt-1">Module complete. Next module: Pacing and Integration</p>
          </div>
          <button onClick={onComplete} className="btn btn-primary">Complete Module</button>
        </div>
      </footer>
    </article>
  )
}
