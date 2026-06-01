import { motion } from 'framer-motion'
import {
  FeynmanCheck,
  Prompt,
} from '../../../components/widgets'
import {
  VisualStepExplainer,
} from '../../../components/visuals'

/**
 * Lesson 3 -- Silence and Space
 * What silence means in groups: comfort, discomfort, resistance,
 * processing. Proxemics. Who speaks, who doesn't, and what that means.
 */

export default function Lesson3_SilenceAndSpace({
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
          Silence and Space
        </h1>
        <p className="font-ui text-ink-secondary text-lg">
          Silence is not empty. It is full of information -- if you learn to read it.
        </p>
      </header>

      {/* Research text */}
      <section className="my-8 max-w-2xl mx-auto">
        <p className="font-reading text-ink-secondary leading-relaxed mb-4">
          Most people treat silence as absence -- a gap to be filled. But in group
          settings, silence is one of the richest signals available. Edward Hall's work
          on proxemics (the study of how humans use space) and later research on
          conversational dynamics show that both silence and physical arrangement
          communicate constantly.
        </p>
        <p className="font-reading text-ink-secondary leading-relaxed mb-4">
          Silence in a group can mean at least four different things: comfort (people
          are thinking together), discomfort (something was said that landed hard),
          resistance (disagreement expressed through withdrawal), or processing
          (the idea needs time to settle). The meaning depends on context, and
          misreading silence -- filling it when it needs to breathe, or ignoring it
          when it signals distress -- is one of the most common mistakes in group
          facilitation.
        </p>
        <p className="font-reading text-ink-secondary leading-relaxed">
          Similarly, who speaks and who stays quiet is not random. Airtime in meetings
          correlates strongly with perceived status, gender, cultural background, and
          whether someone feels psychologically safe. Noticing who is silent -- and
          wondering why -- is as important as listening to who speaks.
        </p>
      </section>

      {/* ---- VISUAL EXPLAINER ---- */}
      <VisualStepExplainer
        title="Four types of group silence"
        steps={[
          {
            visual: (
              <div className="flex flex-col items-center gap-3 py-4">
                <div className="grid grid-cols-2 gap-3 w-full max-w-md">
                  {[
                    {
                      type: 'Comfort silence',
                      color: '#4F7A5A',
                      signs: 'Relaxed postures, soft expressions, people nodding or looking inward',
                      means: 'The group is processing together. Do not fill it.',
                    },
                    {
                      type: 'Discomfort silence',
                      color: '#B89466',
                      signs: 'Shifted gazes, someone looking down, subtle tension in shoulders',
                      means: 'Something landed hard. Acknowledge it gently.',
                    },
                    {
                      type: 'Resistance silence',
                      color: '#5B6F8C',
                      signs: 'Crossed arms, averted eyes, tight jaws, conspicuous stillness',
                      means: 'Disagreement expressed through withdrawal. Invite it into words.',
                    },
                    {
                      type: 'Processing silence',
                      color: '#4F7A5A',
                      signs: 'Furrowed brows, slight head tilts, eyes moving as if reading internally',
                      means: 'The idea needs time. Wait. This silence is productive.',
                    },
                  ].map((item) => (
                    <div key={item.type} className="bg-surface rounded-calm p-3 border-l-4" style={{ borderColor: item.color }}>
                      <p className="text-xs font-ui font-semibold mb-1" style={{ color: item.color }}>{item.type}</p>
                      <p className="text-[10px] font-reading text-ink-secondary mb-1">{item.signs}</p>
                      <p className="text-[9px] font-reading text-ink-tertiary italic">{item.means}</p>
                    </div>
                  ))}
                </div>
              </div>
            ),
            caption:
              'The same silence can mean completely different things. Reading the body language that accompanies it -- and the context that produced it -- helps you respond appropriately.',
          },
          {
            visual: (
              <div className="flex flex-col items-center gap-4 py-4">
                <div className="bg-surface rounded-calm p-5 border border-line-soft max-w-sm w-full">
                  <p className="font-ui text-xs font-semibold text-ink-primary mb-3 text-center">
                    Space and arrangement
                  </p>
                  <div className="space-y-3">
                    {[
                      { signal: 'Seating choice', note: 'Who sits next to whom? Who chooses the head of the table? Who sits furthest from the door?' },
                      { signal: 'Physical distance', note: 'Leaning in signals engagement. Leaning back signals evaluation or withdrawal.' },
                      { signal: 'Barriers', note: 'Laptops, notebooks, or bags placed between people create unconscious boundaries.' },
                      { signal: 'Orientation', note: 'Whose body faces the speaker? Whose is angled toward the exit?' },
                    ].map((item, i) => (
                      <div key={i} className="p-2 rounded-calm" style={{ backgroundColor: 'rgba(79,122,90,0.06)' }}>
                        <p className="text-[10px] font-ui font-semibold" style={{ color: '#4F7A5A' }}>{item.signal}</p>
                        <p className="text-[9px] font-reading text-ink-tertiary mt-0.5">{item.note}</p>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            ),
            caption:
              'Proxemics -- how people use physical space -- communicates constantly. Seating, distance, barriers, and body orientation all carry information about relationships, comfort, and engagement.',
          },
        ]}
      />

      {/* ---- PROMPT ---- */}
      <section className="my-10">
        <Prompt
          id="silence-observation"
          question="In your next group setting -- a meeting, a class, a dinner -- pay attention to silence. When does it happen? How long does it last? What type does it seem to be (comfort, discomfort, resistance, processing)? How do people respond to it? Write your observations here."
          onSave={savePromptAnswer}
        />
      </section>

      {/* ---- FeynmanCheck ---- */}
      <FeynmanCheck
        id="reading-rooms-silence-feynman"
        prompt="Explain to someone why silence in a group is not empty. Describe the four types of group silence and give an example of how misreading silence -- filling it when it needs to breathe, or ignoring it when it signals distress -- could cause harm."
        rubric={[
          'You described at least three types of group silence with concrete indicators.',
          'You explained why the impulse to fill silence can be counterproductive.',
          'You gave an example of misreading silence and its consequences.',
          'You connected silence-reading to the broader skill of group observation.',
        ]}
      />

      {/* ---- Footer ---- */}
      <footer className="mt-16 pt-8 border-t border-line-soft">
        <div className="flex items-center justify-between">
          <div>
            <p className="text-sm text-ink-tertiary font-ui">
              Lesson 3 of 4 &middot; Reading Rooms
            </p>
            <p className="text-sm text-ink-secondary font-ui mt-1">
              Next: Field Practice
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
