import Reveal from './Reveal';

const steps = [
  {
    num: '01.',
    text: (
      <>
        Form a team of exactly <strong>4 members</strong>.
        Members can come from different universities or colleges.
      </>
    ),
  },
  {
    num: '02.',
    text: (
      <>
        Prepare a <strong>project proposal in PDF</strong> including:
        Project Title, Team Members, School, Problem Statement, Proposed Solution,
        Methodology, Expected Output, and Tools/Technologies to be Used.
      </>
    ),
  },
  {
    num: '03.',
    text: (
      <>
        Submit via the <strong>online registration form</strong> at{' '}
        <a href="https://bit.ly/HerosMedalRegistration" target="_blank" rel="noopener noreferrer">
          bit.ly/HerosMedalRegistration
        </a>{' '}
        before the deadline.
      </>
    ),
  },
  {
    num: '04.',
    text: (
      <>
        Have at least one team member <strong>attend the Ideathon webinar</strong>
        {' '}(Day 1) to refine your idea. Register at{' '}
        <a href="https://bit.ly/HerosMedalIdeathon" target="_blank" rel="noopener noreferrer">
          bit.ly/HerosMedalIdeathon
        </a>.
      </>
    ),
  },
  {
    num: '05.',
    text: (
      <>
        <strong>Top 10 teams</strong> are notified via email after proposal screening.
        Finals are held on <strong>March 14, 2026</strong>.
      </>
    ),
  },
];

export default function RegisterSection() {
  return (
    <section id="register" className="bg-panel">
      <div className="section-inner">
        <h2 className="pixel-heading">How to <em>Register</em></h2>

        <Reveal className="reg-box">
          <p className="reg-deadline">DEADLINE: MARCH 9, 2026 · 11:59 PM</p>

          <p className="reg-fee">
            Registration fee: <strong>PHP 250 per team</strong>
            {' '}(qualified finalists only — payment details sent via email)
          </p>

          <div className="reg-steps">
            {steps.map(({ num, text }) => (
              <div key={num} className="reg-step">
                <span className="step-num">{num}</span>
                <span className="step-text">{text}</span>
              </div>
            ))}
          </div>

          <div className="btn-row">
            <a
              href="https://bit.ly/HerosMedalRegistration"
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-red"
            >
              Register Your Team
            </a>
            <a
              href="https://bit.ly/HerosMedalIdeathon"
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-gold"
            >
              Ideathon Sign-Up
            </a>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
