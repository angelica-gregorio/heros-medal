import { useEffect, useRef } from 'react';
import Reveal from './Reveal';

function CriteriaBar({ pct }) {
  const barRef = useRef(null);

  useEffect(() => {
    const el = barRef.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          el.style.width = pct + '%';
          observer.unobserve(el);
        }
      },
      { threshold: 0.3 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, [pct]);

  return (
    <div className="criteria-bar-wrap">
      <div ref={barRef} className="criteria-bar-fill" style={{ width: 0, transition: 'width 1.2s ease' }} />
    </div>
  );
}

const criteria = [
  { pct: 30, name: 'Innovation & Creativity', desc: 'How different is this from existing products or approaches? Does the project introduce original ideas, features, or applications of technology? How effectively were innovative aspects implemented in the prototype?', delay: 0 },
  { pct: 30, name: 'Execution', desc: 'Is the design clear, intuitive, and user-friendly? Does the prototype clearly show how the solution works? Did the team demonstrate strong technical or design skills?', delay: 80 },
  { pct: 20, name: 'Relevance & Feasibility', desc: 'Is the problem clearly defined and supported by context or research? Is the problem important and relevant? Is the solution realistic and possible to implement?', delay: 160 },
  { pct: 10, name: 'Theme Relevance', desc: 'Does the project clearly align with SDG 9? Is the theme integrated meaningfully into the solution?', delay: 240 },
  { pct: 10, name: 'Impact', desc: 'Who will benefit from this project? How does it help solve a real problem? Is the impact clear and meaningful?', delay: 320 },
];

const presRows = [
  { seg: 'Preparation', time: '2 minutes', highlight: false },
  { seg: 'Presentation', time: '5 minutes', highlight: true },
  { seg: 'Q&A with Judges', time: '3 minutes', highlight: false },
];

export default function CriteriaSection() {
  return (
    <section id="criteria" className="bg-dark">
      <div className="section-inner">
        <h2 className="pixel-heading">Criteria for <em>Judging</em></h2>

        <div className="criteria-grid">
          {criteria.map(({ pct, name, desc, delay }) => (
            <Reveal key={name} className="criteria-card" delay={delay}>
              <div className="criteria-watermark" aria-hidden="true">{pct}</div>
              <span className="criteria-pct">{pct}%</span>
              <span className="criteria-name">{name}</span>
              <p className="criteria-desc">{desc}</p>
              <CriteriaBar pct={pct} />
            </Reveal>
          ))}
        </div>

        <Reveal className="pres-table" delay={100}>
          <div className="pres-table-head">
            <div>Segment</div>
            <div>Time Allotted</div>
          </div>
          {presRows.map(({ seg, time, highlight }) => (
            <div key={seg} className={`pres-row${highlight ? ' highlight' : ''}`}>
              <div>{seg}</div>
              <div>{time}</div>
            </div>
          ))}
          <div className="pres-total">
            Total per team: 10 minutes &nbsp;·&nbsp; Strict limits enforced
          </div>
        </Reveal>
      </div>
    </section>
  );
}
