import Reveal from './Reveal';

const ruleGroups = [
  {
    title: 'Eligibility',
    delay: 0,
    rules: [
      { text: 'Open to all undergraduate students', no: false },
      { text: 'Teams must be officially registered', no: false },
      { text: 'Exactly 4 members per team', no: false },
      { text: 'Mixed-university teams are allowed', no: false },
      { text: 'Only one team per participant', no: false },
      { text: 'ACCESS DLSU officers may not join', no: true },
    ],
  },
  {
    title: 'Skill Requirements',
    delay: 100,
    rules: [
      { text: 'No coding skills required', no: false },
      { text: 'All academic backgrounds welcome', no: false },
      { text: 'Design, research, and presentation skills are valued', no: false },
      { text: 'Both technical and non-technical teams may participate', no: false },
    ],
  },
  {
    title: 'Pre-Existing Work',
    delay: 200,
    rules: [
      { text: 'Pre-existing projects are not allowed', no: true },
      { text: 'All ideation and design must be new or an improvement', no: false },
      { text: 'Minor reusable assets (UI snippets, templates) are permitted', no: false },
      { text: 'Reusing a completed project means disqualification', no: true },
    ],
  },
  {
    title: 'Use of AI Tools',
    delay: 300,
    rules: [
      { text: 'AI tools are permitted', no: false },
      { text: 'AI usage must be fully disclosed in your pitch', no: false },
      { text: 'AI must assist — not replace — the team\'s understanding', no: false },
      { text: 'Judges may ask follow-up technical questions', no: false },
      { text: 'Failure to disclose = disqualification', no: true },
    ],
  },
  {
    title: 'Event Rules & Conduct',
    delay: 100,
    rules: [
      { text: 'Comply with all venue and safety requirements', no: false },
      { text: 'Follow instructions from organizers', no: false },
      { text: 'All submitted work must be original', no: false },
      { text: 'Plagiarism in any form is prohibited', no: true },
    ],
  },
  {
    title: 'Submission Rules',
    delay: 200,
    rules: [
      { text: 'Only the Team Leader may submit deliverables', no: false },
      { text: 'GitHub repositories must be public', no: false },
      { text: 'Late submissions will not be accepted', no: true },
      { text: 'No changes allowed after submission', no: true },
      { text: 'Team members cannot be replaced after start', no: true },
    ],
  },
];

export default function RulesSection() {
  return (
    <section id="rules" className="bg-dark">
      <div className="section-inner">
        <h2 className="pixel-heading">Hackathon <em>Rulebook</em></h2>

        <div className="rules-grid">
          {ruleGroups.map(({ title, delay, rules }) => (
            <Reveal key={title} className="rule-group" delay={delay}>
              <div className="rule-group-title">{title}</div>
              <ul className="rule-list">
                {rules.map(({ text, no }) => (
                  <li key={text} className={no ? 'no' : ''}>
                    {text}
                  </li>
                ))}
              </ul>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
