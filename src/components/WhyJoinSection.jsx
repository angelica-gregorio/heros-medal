import Reveal from './Reveal';

const features = [
  {
    delay: 0,
    icon: (
      <svg width="28" height="36" viewBox="0 0 28 36" fill="none">
        <polygon points="16,0 4,20 14,20 12,36 24,14 14,14" fill="#f5c842" />
      </svg>
    ),
    label: 'Build Under Pressure',
    desc: 'Experience how real engineers work with deadlines and hard constraints.',
  },
  {
    delay: 80,
    icon: (
      <svg width="32" height="32" viewBox="0 0 32 32" fill="none">
        <rect x="13" y="2" width="6" height="10" rx="3" fill="#f5c842" />
        <rect x="2" y="20" width="16" height="6" rx="2" transform="rotate(-45 2 20)" fill="#f5c842" />
        <rect x="14" y="10" width="5" height="18" rx="2" transform="rotate(-45 14 10)" fill="#f5c842" />
      </svg>
    ),
    label: 'Sharpen Skills',
    desc: 'Improve rapid prototyping, debugging, and technical pitching.',
  },
  {
    delay: 160,
    icon: (
      <svg width="32" height="36" viewBox="0 0 32 36" fill="none">
        <rect x="4" y="0" width="24" height="4" rx="2" fill="#f5c842" />
        <rect x="6" y="4" width="20" height="16" rx="10" fill="#f5c842" />
        <rect x="14" y="20" width="4" height="8" fill="#b88c22" />
        <rect x="8" y="28" width="16" height="4" rx="2" fill="#f5c842" />
        <rect x="2" y="4" width="4" height="10" rx="2" fill="#b88c22" />
        <rect x="26" y="4" width="4" height="10" rx="2" fill="#b88c22" />
      </svg>
    ),
    label: 'Compete & Stand Out',
    desc: 'Gain competitive experience and recognition that strengthens your portfolio.',
  },
  {
    delay: 240,
    icon: (
      <svg width="40" height="30" viewBox="0 0 40 30" fill="none">
        <circle cx="12" cy="8" r="6" fill="#f5c842" />
        <rect x="4" y="16" width="16" height="14" rx="4" fill="#f5c842" />
        <circle cx="28" cy="8" r="6" fill="#b88c22" />
        <rect x="20" y="16" width="16" height="14" rx="4" fill="#b88c22" />
      </svg>
    ),
    label: 'Collaborate',
    desc: 'Work with driven peers from different schools ready to build and compete.',
  },
  {
    delay: 320,
    icon: (
      <svg width="32" height="32" viewBox="0 0 32 32" fill="none">
        <circle cx="16" cy="16" r="13" stroke="#f5c842" strokeWidth="3" fill="none" />
        <ellipse cx="16" cy="16" rx="6" ry="13" stroke="#f5c842" strokeWidth="2" fill="none" />
        <line x1="3" y1="16" x2="29" y2="16" stroke="#f5c842" strokeWidth="2" />
        <line x1="6" y1="9" x2="26" y2="9" stroke="#f5c842" strokeWidth="1.5" />
        <line x1="6" y1="23" x2="26" y2="23" stroke="#f5c842" strokeWidth="1.5" />
      </svg>
    ),
    label: 'Real-World Prep',
    desc: 'Hands-on experience that translates directly to internships, thesis, and future hackathons.',
  },
];

const techTags = [
  'Python', 'Java', 'C / C++', 'JavaScript', 'C#', 'PHP',
  'React', 'Angular', 'Vue', 'Node.js', 'Django', 'Flask',
  'Spring Boot', 'TensorFlow', 'PyTorch', 'Arduino', 'Raspberry Pi',
  'ESP32', 'Firebase', 'AWS', 'Google Cloud', 'Azure', 'REST APIs',
];

const designTags = ['Figma', 'Adobe XD', 'Tinkercad', 'Fusion 360', 'Canva'];

export default function WhyJoinSection() {
  return (
    <section id="why" className="bg-dark">
      <div className="section-inner">
        <h2 className="pixel-heading">Why <em>You</em> Should Join</h2>

        <div className="feature-grid">
          {features.map(({ delay, icon, label, desc }) => (
            <Reveal key={label} className="feature-card" delay={delay}>
              <div className="feature-icon" aria-hidden="true">{icon}</div>
              <span className="feature-label">{label}</span>
              <p className="feature-desc">{desc}</p>
            </Reveal>
          ))}
        </div>

        <Reveal className="who-box" delay={100} style={{ marginTop: '3rem' }}>
          <p>
            Open to <strong>all undergraduate students</strong> regardless of degree program
            or prior hackathon experience. No specific program or specialization required.
          </p>
          <p>
            Whether you come from an engineering, computing, or non-technical background,
            what matters most is <strong>curiosity, teamwork, and the drive to create</strong>.
          </p>
        </Reveal>

        <p className="tag-section-title">Allowed Technologies</p>

        <Reveal className="tag-row" delay={0}>
          {techTags.map(t => <span key={t} className="tag">{t}</span>)}
          {designTags.map(t => <span key={t} className="tag tag-red">{t}</span>)}
        </Reveal>

        <p className="tag-note">
          No restrictions on programming languages or development platforms — all tools must be disclosed during final presentation.
        </p>
      </div>
    </section>
  );
}
