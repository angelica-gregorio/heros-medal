import StarCanvas from './StarCanvas';
import GrassScene from './GrassScene';

export default function HeroSection() {
  return (
    <section id="hero" aria-label="Hero section">
      <StarCanvas />

      <div className="hero-content">
        <div className="hud-bar" aria-hidden="true">
          <span>1P &nbsp; 0052413</span>
          <span>SCORE &nbsp; 0012367</span>
          <span className="hud-lives">
            <span className="lives-row">
              <span className="heart" />
              <span className="heart" />
              <span className="heart" />
            </span>
          </span>
        </div>

        <h1 className="hero-title">
          THE HERO'S MEDAL<br />HACKATHON
        </h1>

        <p className="hero-subtitle">Earn Your Place on the Leaderboard</p>

        <div className="medal-wrap" aria-hidden="true" role="presentation">
          <div className="medal-ribbon" />
          <div className="medal-body" />
        </div>

        <p className="insert-coin" aria-hidden="true">— INSERT COIN —</p>

        <p className="hero-org">
          Presented by ACCESS DLSU &nbsp;·&nbsp; De La Salle University Manila
        </p>

        <div className="btn-row">
          <a
            href="https://bit.ly/HerosMedalRegistration"
            target="_blank"
            rel="noopener noreferrer"
            className="btn btn-red"
          >
            Register Now
          </a>
          <a
            href="https://bit.ly/HerosMedalIdeathon"
            target="_blank"
            rel="noopener noreferrer"
            className="btn btn-gold"
          >
            Join Ideathon
          </a>
        </div>
      </div>

      <GrassScene />
    </section>
  );
}
