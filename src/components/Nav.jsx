import { useState, useEffect } from 'react';

const NAV_LINKS = [
  { href: '#about',    label: 'About' },
  { href: '#why',      label: 'Why Join' },
  { href: '#timeline', label: 'Timeline' },
  { href: '#criteria', label: 'Criteria' },
  { href: '#prizes',   label: 'Prizes' },
  { href: '#rules',    label: 'Rules' },
  { href: '#register', label: 'Register' },
  { href: '#contact',  label: 'Contact' },
];

function Hearts() {
  return (
    <span className="lives-row" aria-label="3 lives">
      {[0, 1, 2].map(i => (
        <span
          key={i}
          className="heart"
          aria-hidden="true"
          style={{ animationDelay: (i * 0.4) + 's' }}
        />
      ))}
    </span>
  );
}

export default function Nav() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('');

  useEffect(() => {
    const sections = document.querySelectorAll('section[id]');

    const onScroll = () => {
      let current = '';
      sections.forEach(sec => {
        if (window.scrollY >= sec.offsetTop - 90) current = sec.id;
      });
      setActiveSection(current);
    };

    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <nav id="nav" role="navigation" aria-label="Main navigation">
      <div className="nav-logo">
        HERO'S MEDAL<br />HACKATHON
      </div>

      <button
        className="nav-toggle"
        id="nav-toggle"
        aria-label="Toggle navigation"
        aria-expanded={menuOpen}
        onClick={() => setMenuOpen(v => !v)}
      >
        <span /><span /><span />
      </button>

      <ul className={`nav-links${menuOpen ? ' open' : ''}`} role="list">
        {NAV_LINKS.map(({ href, label }) => (
          <li key={href}>
            <a
              href={href}
              className={activeSection === href.slice(1) ? 'active' : ''}
              onClick={() => setMenuOpen(false)}
            >
              {label}
            </a>
          </li>
        ))}
      </ul>

      <div className="nav-hud" aria-label="Game HUD">
        <div>1P &nbsp;<span className="hud-score">0052413</span></div>
        <div>SCORE &nbsp;<span className="hud-score">0052413</span></div>
        <div className="hud-lives">
          LIVES <Hearts />
        </div>
      </div>
    </nav>
  );
}
