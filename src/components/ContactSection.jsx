import Reveal from './Reveal';

const contacts = [
  {
    role: 'President',
    name: 'Angelica G. Gregorio',
    email: 'ag.gregorio@access.dlsu.edu.ph',
    phone: '0991 658 7472',
    delay: 0,
  },
  {
    role: 'EVP for Externals',
    name: 'Ron John Galvez',
    email: 'rj.galvez@access.dlsu.edu.ph',
    phone: '0976 007 5841',
    delay: 120,
  },
  {
    role: 'Project Head',
    name: 'Johanna Claudia Alquitran',
    email: 'jc.alquitran@access.dlsu.edu.ph',
    phone: '0956 275 3503',
    delay: 240,
  },
];

export default function ContactSection() {
  return (
    <section id="contact" className="bg-dark">
      <div className="section-inner">
        <h2 className="pixel-heading"><em>Contact</em> Us</h2>

        <div className="contact-grid">
          {contacts.map(({ role, name, email, phone, delay }) => (
            <Reveal key={name} className="contact-card" delay={delay}>
              <div className="avatar" aria-hidden="true">
                <div className="avatar-head" />
                <div className="avatar-body" />
              </div>
              <span className="contact-role">{role}</span>
              <div className="contact-name">{name}</div>
              <div className="contact-info">
                <a href={`mailto:${email}`}>{email}</a>
                <br />
                {phone}
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
