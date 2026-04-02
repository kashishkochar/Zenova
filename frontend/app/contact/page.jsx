import ContactForm from '../../components/ContactForm';

export const metadata = {
  title: 'Contact Us — Book a Free Trial Class',
  description:
    'Book a free trial Maths or Science class with Nisha Khurana. No commitment required. Zenova serves students in India and Australia — reach out today.',
  openGraph: {
    title: 'Book a Free Trial | Zenova',
    description: 'Contact Zenova to book your free Maths or Science trial class. Nisha will reach out within 24 hours.',
    url: 'https://zenova.academy/contact',
  },
};

const contactMethods = [
  { icon: '📧', title: 'Email Us', value: 'hello@zenova.academy', sub: 'We respond within 24 hours', href: 'mailto:hello@zenova.academy', color: 'blue' },
  { icon: '📍', title: 'Location', value: 'New Delhi, India', sub: 'Online classes available pan-India', href: '#', color: 'purple' },
];

export default function ContactPage() {
  return (
    <main className="contact-page">
      <section className="page-hero">
        <div className="container page-hero__inner">
          <div className="badge page-hero__badge">📬 Let's Connect</div>
          <h1>Contact Zenova</h1>
          <p>Book a free trial class, ask a question, or just say hello. We'd love to hear from you.</p>
        </div>
        <div className="hero__wave">
          <svg viewBox="0 0 1440 80" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M0 40C360 80 720 0 1080 40C1260 60 1380 50 1440 46V80H0V40Z" fill="white"/>
          </svg>
        </div>
      </section>

      <section className="section-sm">
        <div className="container">
          <div className="contact-methods-grid">
            {contactMethods.map(({ icon, title, value, sub, href, color }) => (
              <a
                key={title}
                href={href}
                className={`contact-method contact-method--${color}`}
                target={href.startsWith('http') ? '_blank' : undefined}
                rel="noreferrer"
              >
                <div className="contact-method__icon">{icon}</div>
                <div>
                  <strong>{title}</strong>
                  <span>{value}</span>
                  <small>{sub}</small>
                </div>
              </a>
            ))}
          </div>
        </div>
      </section>

      <section className="section bg-light">
        <div className="container">
          <div className="contact-main">
            <div className="contact-form-wrap">
              <div className="contact-form-header">
                <h2>Book a Free Trial Class</h2>
                <p>Fill in the form below and Nisha will reach out within 24 hours to confirm your session.</p>
              </div>
              {/* ContactForm is a Client Component — handles state & BFF submission */}
              <ContactForm />
            </div>

            <div className="contact-side">
              <div className="contact-side__block">
                <h3>📋 What to Expect</h3>
                <div className="expect-steps">
                  {[
                    ['Submit Your Request', "Fill in the form with your child's details and learning needs."],
                    ['Nisha Will Reach Out', "You'll hear back within 24 hours to schedule your session."],
                    ['Free Trial Session', 'Your child attends a 45-minute free diagnostic + trial session.'],
                    ['Custom Learning Plan', 'A personalised Maths & Science roadmap is shared with you.'],
                  ].map(([title, desc], i) => (
                    <div key={i} className="expect-step">
                      <div className="expect-step__num">{i + 1}</div>
                      <div><strong>{title}</strong><p>{desc}</p></div>
                    </div>
                  ))}
                </div>
              </div>

              <div className="contact-side__block">
                <h3>⏰ Working Hours</h3>
                <div className="hours-list">
                  <div className="hours-row"><span>Monday – Friday</span><strong>9:00 AM – 7:00 PM</strong></div>
                  <div className="hours-row"><span>Saturday</span><strong>9:00 AM – 5:00 PM</strong></div>
                  <div className="hours-row"><span>Sunday</span><strong>On Request</strong></div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
