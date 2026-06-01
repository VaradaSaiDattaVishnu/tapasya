import { motion } from 'framer-motion'
import {
  FeynmanCheck,
  BranchScenario,
} from '../../../components/widgets'
import {
  VisualStepExplainer,
} from '../../../components/visuals'

/**
 * Lesson 2 -- Power Dynamics
 * Formal vs informal power. Status, competence, social capital.
 * How to read who has real influence in a group.
 */

export default function Lesson2_PowerDynamics({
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
          Reading Power in the Room
        </h1>
        <p className="font-ui text-ink-secondary text-lg">
          Authority is visible. Influence is not. Learning to read both
          changes how you understand every group.
        </p>
      </header>

      {/* Research text */}
      <section className="my-8 max-w-2xl mx-auto">
        <p className="font-reading text-ink-secondary leading-relaxed mb-4">
          French and Raven (1959) identified five bases of power: legitimate (title
          and position), reward (ability to provide resources), coercive (ability to
          punish), expert (specialized knowledge), and referent (personal charisma
          and trust). In any group, multiple power structures operate simultaneously.
          The person with the title is not always the person with the influence.
        </p>
        <p className="font-reading text-ink-secondary leading-relaxed mb-4">
          Reading power dynamics means noticing who speaks and who listens, whose
          ideas get taken up and whose get ignored, who people look at before they
          respond, and who has the ability to end a discussion. These signals are
          often subtle. The most powerful person in a meeting may be the one who
          speaks least but whose brief nod moves the group to consensus.
        </p>
        <p className="font-reading text-ink-secondary leading-relaxed">
          This is not cynicism. Understanding power dynamics is essential for
          navigating groups fairly. If you cannot see who holds influence, you
          cannot advocate effectively, build coalitions, or ensure marginalized
          voices are heard. Pretending power does not exist does not make a group
          egalitarian -- it just makes the power invisible.
        </p>
      </section>

      {/* ---- VISUAL EXPLAINER ---- */}
      <VisualStepExplainer
        title="Five bases of power (French & Raven)"
        steps={[
          {
            visual: (
              <div className="flex flex-col items-center gap-3 py-4">
                <div className="space-y-2 w-full max-w-md">
                  {[
                    { type: 'Legitimate', desc: 'Power from position or title', example: 'CEO, department head, elected official', visible: true },
                    { type: 'Reward', desc: 'Power to provide something valued', example: 'Manager who controls promotions, mentor with connections', visible: true },
                    { type: 'Coercive', desc: 'Power to impose consequences', example: 'Supervisor who can fire, peer who can exclude', visible: false },
                    { type: 'Expert', desc: 'Power from specialized knowledge', example: 'The only person who understands the system', visible: false },
                    { type: 'Referent', desc: 'Power from trust and charisma', example: 'The person everyone asks for advice', visible: false },
                  ].map((item, i) => (
                    <motion.div
                      key={item.type}
                      className="flex items-start gap-3 bg-surface rounded-calm p-3 border border-line-soft"
                      initial={{ opacity: 0, y: 8 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: i * 0.2 }}
                    >
                      <div
                        className="w-8 h-8 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5"
                        style={{
                          backgroundColor: item.visible ? 'rgba(79,122,90,0.1)' : 'rgba(184,148,102,0.1)',
                          border: `1.5px solid ${item.visible ? '#4F7A5A' : '#B89466'}`,
                        }}
                      >
                        <span className="text-[9px] font-bold" style={{ color: item.visible ? '#4F7A5A' : '#B89466' }}>
                          {item.visible ? 'V' : 'H'}
                        </span>
                      </div>
                      <div>
                        <p className="text-[11px] font-ui font-semibold text-ink-primary">{item.type}</p>
                        <p className="text-[10px] font-reading text-ink-secondary">{item.desc}</p>
                        <p className="text-[9px] font-reading text-ink-tertiary italic mt-0.5">{item.example}</p>
                      </div>
                    </motion.div>
                  ))}
                </div>
                <p className="text-[9px] font-ui text-ink-tertiary mt-1">
                  V = typically visible &middot; H = often hidden
                </p>
              </div>
            ),
            caption:
              'Legitimate and reward power are usually visible -- you can see who has the title and the resources. Expert and referent power are often invisible until you learn where to look.',
          },
          {
            visual: (
              <div className="flex flex-col items-center gap-4 py-4">
                <div className="bg-surface rounded-calm p-5 border border-line-soft max-w-sm w-full">
                  <p className="font-ui text-xs font-semibold text-ink-primary mb-3 text-center">
                    Signals of hidden power
                  </p>
                  <div className="space-y-2">
                    {[
                      'Who do people look at before responding to a question?',
                      'Whose brief comment changes the direction of the conversation?',
                      'Who can interrupt without being challenged?',
                      'Who speaks last and seems to settle things?',
                      'Whose absence would make the group function differently?',
                    ].map((signal, i) => (
                      <div key={i} className="p-2 rounded-calm" style={{ backgroundColor: 'rgba(79,122,90,0.06)' }}>
                        <p className="text-[10px] font-reading text-ink-secondary">{signal}</p>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            ),
            caption:
              'These five questions reveal who holds informal power. Watch the group\'s eyes and attention -- they point toward influence more reliably than the org chart.',
          },
        ]}
      />

      {/* ---- BRANCH SCENARIO ---- */}
      <section className="my-10">
        <BranchScenario
          id="power-dynamics-scenario"
          scenario='You are in a team meeting. The project manager (legitimate power) presents a plan. A senior engineer (expert power) says nothing but raises an eyebrow. The project manager hesitates, then says "We could also consider other approaches." A junior team member who had an alternative idea stays quiet. You noticed all three dynamics.'
          branches={[
            {
              label: 'Use the opening: "I think Alex had a different approach -- would you share it?" (gatekeeping for the junior member)',
              outcome: 'You used your reading of the power dynamics to create space for the quieter voice. The senior engineer\'s eyebrow created an opening, and you widened it for someone who might not have felt safe to use it themselves. This is power literacy in action.',
              ethicalScore: 'high',
            },
            {
              label: 'Note it privately and talk to the junior member afterward.',
              outcome: 'This is caring but limited. The moment of influence was in the meeting. Afterward, the decision may already be made. There are times when private follow-up is best, but if the meeting is where decisions happen, that is where voices need to be heard.',
              ethicalScore: 'medium',
            },
            {
              label: 'Say nothing -- it is not your place to manage group dynamics.',
              outcome: 'If everyone takes this position, only the people with existing power get heard. "Not my place" is sometimes a reasonable boundary, but it can also be a way of benefiting from a system without taking responsibility for it. Consider: whose interests does your silence serve?',
              ethicalScore: 'low',
            },
          ]}
        />
      </section>

      {/* ---- FeynmanCheck ---- */}
      <FeynmanCheck
        id="reading-rooms-power-dynamics-feynman"
        prompt="Explain the difference between formal power (authority) and informal power (influence) to someone. Describe how you would identify who holds informal power in a meeting, and why this skill matters for fairness."
        rubric={[
          'You clearly distinguished formal from informal power with examples.',
          'You described specific observational signals for hidden power.',
          'You connected power literacy to fairness and inclusion.',
          'You acknowledged that pretending power does not exist does not eliminate it.',
        ]}
      />

      {/* ---- Footer ---- */}
      <footer className="mt-16 pt-8 border-t border-line-soft">
        <div className="flex items-center justify-between">
          <div>
            <p className="text-sm text-ink-tertiary font-ui">
              Lesson 2 of 4 &middot; Reading Rooms
            </p>
            <p className="text-sm text-ink-secondary font-ui mt-1">
              Next: Silence and Space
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
