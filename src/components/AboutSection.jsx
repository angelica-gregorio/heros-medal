import Reveal from './Reveal';

export default function AboutSection() {
  return (
    <section id="about" className="bg-panel">
      <div className="section-inner">
        <h2 className="pixel-heading">About the <em>Event</em></h2>

        <div className="about-grid">
          <Reveal className="pixel-card">
            <div className="card-title">What Is It?</div>
            <div className="card-body">
              <p>
                A <strong>high-intensity, time-bound</strong> hardware or software hackathon
                where participants design and build engineering solutions inspired by{' '}
                <strong>real-world heroism and service</strong>.
              </p>
              <br />
              <p>
                The event begins with a short seminar introducing the problem space,
                constraints, and evaluation criteria. Teams are then given a limited
                timeframe to ideate, prototype, and refine a working solution.
              </p>
              <br />
              <p>
                <strong>Execution over theory.</strong> Work under pressure, make
                engineering trade-offs, and deliver solutions that are both
                innovative and practical.
              </p>
            </div>
          </Reveal>

          <Reveal className="pixel-card" delay={120}>
            <div className="card-title">About ACCESS DLSU</div>
            <div className="card-body">
              <p>
                The <strong>Association of Computer Engineering Students (ACCESS)</strong>
                is the professional student organization representing Computer Engineering
                students of <strong>De La Salle University Manila</strong>.
              </p>
              <br />
              <p>
                Built on the values of <strong>growth, innovation, and collaboration</strong>,
                ACCESS delivers academic initiatives, professional development programs,
                and high-impact events that prepare future-ready engineers.
              </p>
              <br />
              <p>
                Part of the Council of Student Organizations, ACCESS plays an active role
                in student life through community engagement and digital presence.
              </p>
            </div>
          </Reveal>
        </div>

        <Reveal className="sdg-banner" delay={200}>
          <div className="sdg-title">Hackathon Theme</div>
          <div className="sdg-desc">
            <strong>SDG 9 — Industry, Innovation, and Infrastructure</strong><br />
            Build solutions that promote technological advancement, sustainable industrial
            development, resilient infrastructure, and engineering that serves communities.
            All projects must clearly demonstrate alignment with SDG 9 in both concept and execution.
          </div>
        </Reveal>
      </div>
    </section>
  );
}
