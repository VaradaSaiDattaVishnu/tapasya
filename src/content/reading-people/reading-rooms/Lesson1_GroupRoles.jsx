import { motion } from 'framer-motion'
import {
  FeynmanCheck,
  DragMatch,
} from '../../../components/widgets'
import {
  VisualStepExplainer,
  InteractiveQuiz,
} from '../../../components/visuals'

/**
 * Lesson 1 -- Group Roles
 * Benne & Sheats group roles: task roles, maintenance roles,
 * and self-oriented roles. Who leads, who mediates, who disrupts.
 */

export default function Lesson1_GroupRoles({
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
          Who Does What in a Group
        </h1>
        <p className="font-ui text-ink-secondary text-lg">
          Every group has invisible roles. Learning to see them changes how you
          understand what is happening in a room.
        </p>
      </header>

      {/* Research text */}
      <section className="my-8 max-w-2xl mx-auto">
        <p className="font-reading text-ink-secondary leading-relaxed mb-4">
          In 1948, Kenneth Benne and Paul Sheats published a taxonomy of group roles
          that remains one of the most practical frameworks for understanding group
          dynamics. They identified three categories: task roles (people who move the
          work forward), maintenance roles (people who manage the relationships and
          emotional climate), and self-oriented roles (people whose behavior serves
          their own needs at the group's expense).
        </p>
        <p className="font-reading text-ink-secondary leading-relaxed mb-4">
          Most groups need all three role types to function. Task roles without
          maintenance roles produce burnout and conflict. Maintenance roles without
          task roles produce pleasant meetings that accomplish nothing. Self-oriented
          roles are not inherently destructive -- everyone has moments of self-interest
          -- but when they dominate, the group stalls.
        </p>
        <p className="font-reading text-ink-secondary leading-relaxed">
          The key insight: roles are not people. The same person can play the
          initiator in one meeting and the blocker in another. Roles shift with
          context, mood, and stakes. When you learn to see the roles rather than
          labeling the people, you gain a much more accurate and compassionate
          picture of group dynamics.
        </p>
      </section>

      {/* ---- VISUAL EXPLAINER ---- */}
      <VisualStepExplainer
        title="Three categories of group roles (Benne & Sheats)"
        steps={[
          {
            visual: (
              <div className="flex flex-col items-center gap-3 py-4">
                <div className="space-y-4 w-full max-w-md">
                  {[
                    {
                      category: 'Task Roles',
                      color: '#4F7A5A',
                      desc: 'Move the work forward',
                      roles: [
                        { name: 'Initiator', note: 'Proposes ideas, starts new directions' },
                        { name: 'Information seeker', note: 'Asks clarifying questions' },
                        { name: 'Coordinator', note: 'Pulls threads together, synthesizes' },
                        { name: 'Evaluator', note: 'Tests ideas against criteria' },
                      ],
                    },
                    {
                      category: 'Maintenance Roles',
                      color: '#5B6F8C',
                      desc: 'Manage relationships and climate',
                      roles: [
                        { name: 'Encourager', note: 'Affirms contributions, builds warmth' },
                        { name: 'Harmonizer', note: 'Mediates conflict, finds common ground' },
                        { name: 'Gatekeeper', note: 'Ensures quiet voices are heard' },
                        { name: 'Observer', note: 'Notices group process and names it' },
                      ],
                    },
                    {
                      category: 'Self-Oriented Roles',
                      color: '#B89466',
                      desc: 'Serve individual needs',
                      roles: [
                        { name: 'Blocker', note: 'Resists proposals without alternatives' },
                        { name: 'Recognition seeker', note: 'Draws attention to self' },
                        { name: 'Dominator', note: 'Controls airtime and direction' },
                        { name: 'Avoider', note: 'Withdraws, changes subject, stays silent' },
                      ],
                    },
                  ].map((cat) => (
                    <div key={cat.category} className="bg-surface rounded-calm p-4 border-l-4" style={{ borderColor: cat.color }}>
                      <p className="text-xs font-ui font-semibold mb-1" style={{ color: cat.color }}>{cat.category}</p>
                      <p className="text-[10px] font-reading text-ink-tertiary mb-2">{cat.desc}</p>
                      <div className="grid grid-cols-2 gap-2">
                        {cat.roles.map((role) => (
                          <div key={role.name} className="p-1.5 rounded" style={{ backgroundColor: 'rgba(0,0,0,0.02)' }}>
                            <p className="text-[10px] font-ui font-semibold text-ink-secondary">{role.name}</p>
                            <p className="text-[9px] font-reading text-ink-tertiary">{role.note}</p>
                          </div>
                        ))}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            ),
            caption:
              'Twelve roles across three categories. Remember: these are hats people wear, not personalities. The same person wears different hats in different meetings.',
          },
        ]}
      />

      {/* ---- DRAG MATCH ---- */}
      <section className="my-10">
        <DragMatch
          id="group-role-matching"
          instruction="Match each behavior to the group role it most likely reflects."
          pairs={[
            { term: '"What if we tried a completely different approach?"', match: 'Initiator (task)' },
            { term: '"We have not heard from Priya yet -- what do you think?"', match: 'Gatekeeper (maintenance)' },
            { term: '"That will never work. We tried it last year."', match: 'Blocker (self-oriented)' },
            { term: '"I see that Alex and Jordan are saying similar things -- can we combine?"', match: 'Coordinator (task)' },
            { term: '"Great point, that builds really well on what you said earlier"', match: 'Encourager (maintenance)' },
            { term: 'Talks for five minutes straight without inviting input', match: 'Dominator (self-oriented)' },
          ]}
        />
      </section>

      {/* ---- INTERACTIVE QUIZ ---- */}
      <InteractiveQuiz
        questions={[
          {
            prompt: 'According to Benne and Sheats, group roles are:',
            options: [
              { id: 'fixed', label: 'Fixed traits that define a person across all groups', correct: false },
              { id: 'context', label: 'Behaviors that shift with context, mood, and stakes', correct: true },
              { id: 'assigned', label: 'Formally assigned positions like chairperson or secretary', correct: false },
            ],
          },
          {
            prompt: 'A group with only task roles and no maintenance roles will likely:',
            options: [
              { id: 'efficient', label: 'Be maximally efficient', correct: false },
              { id: 'burnout', label: 'Produce burnout and unresolved conflict', correct: true },
              { id: 'creative', label: 'Be more creative', correct: false },
            ],
          },
          {
            prompt: 'The "gatekeeper" role is important because:',
            options: [
              { id: 'block', label: 'It blocks disruptive people from speaking', correct: false },
              { id: 'quiet', label: 'It ensures quieter voices are included in the conversation', correct: true },
              { id: 'time', label: 'It manages the meeting agenda and time', correct: false },
            ],
          },
        ]}
      />

      {/* ---- FeynmanCheck ---- */}
      <FeynmanCheck
        id="reading-rooms-group-roles-feynman"
        prompt="Explain the three categories of group roles to someone who has never heard of them. Use a real meeting or group setting as your example. Why is it important to see roles as behaviors rather than fixed personality traits?"
        rubric={[
          'You described all three categories with clear examples.',
          'You used a concrete group setting to illustrate.',
          'You emphasized that roles are contextual, not characterological.',
          'You explained why a group needs both task and maintenance roles.',
        ]}
      />

      {/* ---- Footer ---- */}
      <footer className="mt-16 pt-8 border-t border-line-soft">
        <div className="flex items-center justify-between">
          <div>
            <p className="text-sm text-ink-tertiary font-ui">
              Lesson 1 of 4 &middot; Reading Rooms
            </p>
            <p className="text-sm text-ink-secondary font-ui mt-1">
              Next: Power Dynamics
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
