import Reveal from './Reveal';

const timelineItems = [
  {
    status: 'done',
    date: 'March 9, 2026 · 11:59 PM',
    event: 'Registration & Proposal Deadline',
    detail: 'Submit your team of 4 plus your project proposal (PDF) via the online registration form.',
    nodeType: 'check',
    delay: 0,
  },
  {
    status: 'done',
    date: 'Day 1 — Webinar',
    event: 'Ideathon Session',
    detail: 'Frame and refine your ideas. At least one team member must attend. Consultation and guidance provided by organizers.',
    nodeType: 'check',
    delay: 100,
  },
  {
    status: 'active',
    date: 'Post-Screening',
    event: 'Top 10 Teams Notified',
    detail: 'Finalists selected via proposal screening. Notified via email. Registration fee of PHP 250 per team applies to qualifying teams only.',
    nodeType: 'star',
    delay: 200,
  },
  {
    status: '',
    date: 'March 13, 2026 · 11:59 PM',
    event: 'Final Submission Deadline',
    detail: 'All materials submitted by Team Leader. Late submissions not accepted. No updates allowed after submission.',
    nodeType: 'bang',
    delay: 300,
  },
  {
    status: '',
    date: 'March 14, 2026',
    event: 'Finals & Demo Day',
    detail: 'Present your pitch deck and live prototype. 5-minute presentation, 3-minute Q&A. Top teams recognized and prizes awarded.',
    nodeType: 'play',
    delay: 400,
  },
];

function TimelineNode({ type }) {
  if (type === 'check') return <span className="node-check" aria-hidden="true" />;
  if (type === 'star')  return <span className="node-star"  aria-hidden="true" />;
  if (type === 'bang')  return <span className="node-bang"  aria-hidden="true">!</span>;
  if (type === 'play')  return <span className="node-play"  aria-hidden="true" />;
  return null;
}

export default function TimelineSection() {
  return (
    <section id="timeline" className="bg-alt">
      <div className="section-inner">
        <h2 className="pixel-heading">Event <em>Timeline</em></h2>

        <div className="timeline-wrap">
          <div className="timeline-track" aria-hidden="true" />

          {timelineItems.map(({ status, date, event, detail, nodeType, delay }) => (
            <Reveal
              key={event}
              className={`timeline-item${status ? ' ' + status : ''}`}
              delay={delay}
            >
              <div className="timeline-node" aria-label={status || 'Upcoming'}>
                <TimelineNode type={nodeType} />
              </div>
              <div className="timeline-content">
                <div className="timeline-date">{date}</div>
                <div className="timeline-event">{event}</div>
                <div className="timeline-detail">{detail}</div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
