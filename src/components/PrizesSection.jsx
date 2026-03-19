import Reveal from './Reveal';

const podium = [
  { place: 'place-silver', label: '1st Runner Up', amount: 'PHP 8,000', rank: '2', color: '#c0c0c0', delay: 100 },
  { place: 'place-gold',   label: 'Champion',      amount: 'PHP 10,000', rank: '1', color: '#ffd700', delay: 0   },
  { place: 'place-bronze', label: '2nd Runner Up', amount: 'PHP 5,000',  rank: '3', color: '#cd7f32', delay: 200 },
];

export default function PrizesSection() {
  return (
    <section id="prizes" className="bg-panel">
      <div className="section-inner">
        <h2 className="pixel-heading"><em>Prize</em> Pool</h2>

        <div className="podium-outer">
          {podium.map(({ place, label, amount, rank, color, delay }) => (
            <Reveal key={label} className={`podium-block ${place}`} delay={delay}>
              <div className="trophy-wrap" aria-hidden="true">
                <div className="trophy-cup" style={{ color }} />
                <div className="trophy-base" style={{ background: color }} />
              </div>
              <div className="podium-place">{label}</div>
              <div className="podium-amount">{amount}</div>
              <div className="podium-bar" aria-hidden="true">
                <span className="podium-rank">{rank}</span>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
