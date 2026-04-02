'use client';

import Link from 'next/link';
import useRegionStore from '../store/useRegionStore';

const stats = [
  { value: '500+', label: 'Students Taught' },
  { value: '95%', label: 'Grade Improvement' },
  { value: '8+', label: 'Years Experience' },
  { value: '4.9★', label: 'Average Rating' },
];

const subjects = [
  {
    icon: '📐',
    title: 'Mathematics',
    desc: 'Numbers, Algebra, Geometry, Mensuration, Statistics & more — from foundational to advanced.',
    color: 'blue',
  },
  {
    icon: '🔬',
    title: 'Science',
    desc: 'Physics, Chemistry, Biology — taught with real-world examples and hands-on understanding.',
    color: 'green',
  },
];

const benefits = [
  { icon: '🎯', title: 'Personalized Learning Plans', desc: "Every student is unique. We craft custom Maths & Science learning paths tailored to each student's pace, strengths, and goals." },
  { icon: '🧠', title: 'Concept-First Approach', desc: 'We focus on deep understanding, not rote memorization. Students learn the "why" behind every concept in Maths and Science.' },
  { icon: '📈', title: 'Proven Results', desc: '95% of our students see measurable grade improvement within 8 weeks of starting with Zenova.' },
  { icon: '💬', title: 'Regular Feedback', desc: "Parents receive detailed progress reports so you're always in the loop about your child's development." },
  { icon: '🏆', title: 'Exam-Ready Preparation', desc: 'Targeted strategies, practice papers, and mock tests tailored for each exam — from school tests to competitive exams.' },
  { icon: '❤️', title: 'Safe & Encouraging Space', desc: 'We build confidence alongside knowledge. Students feel safe to ask questions and make beautiful mistakes.' },
];

const methodology = [
  { step: '01', title: 'Assess & Understand', desc: 'We begin with a free diagnostic session to understand where the student stands in Maths & Science and what they need.' },
  { step: '02', title: 'Build a Learning Roadmap', desc: 'A custom plan is created with milestones, topics, and timelines aligned to their academic goals.' },
  { step: '03', title: 'Teach, Practice & Refine', desc: 'Highly interactive sessions focused on concept clarity, followed by guided practice and real-time correction.' },
  { step: '04', title: 'Review & Grow', desc: 'Regular assessments track progress. We adjust the plan as needed to keep every student on track.' },
];

const testimonialPreviews = [
  { quote: 'My daughter went from failing Maths to scoring 88% in just 3 months. The way concepts are explained is truly exceptional.', name: 'Priya Mehta', role: 'Parent of Class 9 Student', avatar: 'PM' },
  { quote: "Science used to feel impossible for my son. After 6 weeks with Zenova, he started solving problems on his own and loves his Science sessions.", name: 'Ananya Krishnan', role: 'Parent of Class 7 Student', avatar: 'AK' },
  { quote: "Zenova isn't just tutoring — it's mentoring. My son's confidence in Maths and Science has grown tremendously alongside his grades.", name: 'Rekha Sharma', role: 'Parent of Class 7 Student', avatar: 'RS' },
];

const australianExams = [
  { icon: '📋', name: 'NAPLAN', desc: 'National literacy & numeracy assessment' },
  { icon: '📐', name: 'AMC', desc: 'Australian Mathematics Competition' },
  { icon: '🦘', name: 'Math Kangaroo', desc: 'International Maths competition' },
  { icon: '🏅', name: 'AMO', desc: 'Australian Mathematics Olympiad' },
  { icon: '🔭', name: 'Science Olympiad', desc: 'National Science Olympiad preparation' },
  { icon: '📝', name: 'SAT', desc: 'Standardized test prep — Maths focus' },
];

export default function HomeClient() {
  const { region, setRegion } = useRegionStore();

  return (
    <main>
      {/* ===== REGION SELECTOR ===== */}
      <section className="region-section">
        <div className="region-section__bg-shapes">
          <div className="hero__shape hero__shape-1" />
          <div className="hero__shape hero__shape-2" />
        </div>
        <div className="container region-section__inner">
          <div className="region-section__header">
            <div className="badge region-badge">🌏 Choose Your Region</div>
            <h1 className="region-section__title">
              Expert Maths & Science<br />
              <span className="hero__title-accent">Tutoring for Classes 1–10</span>
            </h1>
            <p className="region-section__subtitle">
              Personalised, concept-first tutoring with Nisha Khurana — M.Sc. Physics &amp; NAPLAN Certified Tutor
            </p>
          </div>

          <div className="region-cards">
            <div
              className={`region-card region-card--india${region === 'india' ? ' region-card--active' : ''}`}
              onClick={() => setRegion('india')}
            >
              <div className="region-card__flag">🇮🇳</div>
              <h2>Indian Students</h2>
              <p className="region-card__tagline">Classes 1–10 · CBSE / ICSE / State Boards</p>
              <ul className="region-card__highlights">
                <li><span>✓</span> Maths & Science for Classes 1–10</li>
                <li><span>✓</span> Board exam preparation</li>
                <li><span>✓</span> Olympiad coaching</li>
                <li><span>✓</span> Concept clarity sessions</li>
                <li><span>✓</span> Online & personalised</li>
              </ul>
              <button className={`btn btn-lg${region === 'india' ? ' btn-white' : ' btn-primary'} region-card__btn`}>
                {region === 'india' ? '✓ Selected' : "I'm an Indian Student →"}
              </button>
            </div>

            <div
              className={`region-card region-card--australia${region === 'australia' ? ' region-card--active region-card--australia-active' : ''}`}
              onClick={() => setRegion('australia')}
            >
              <div className="region-card__flag">🇦🇺</div>
              <div className="naplan-badge-pill">⭐ NAPLAN Certified Tutor</div>
              <h2>Australian Students</h2>
              <p className="region-card__tagline">Years 1–10 · NAPLAN · AMC · Olympiads</p>
              <ul className="region-card__highlights">
                <li><span>✓</span> NAPLAN Maths & Science prep</li>
                <li><span>✓</span> AMC · AMO · Math Kangaroo</li>
                <li><span>✓</span> Science & Maths Olympiads</li>
                <li><span>✓</span> SAT Maths preparation</li>
                <li><span>✓</span> Real & highly interactive sessions</li>
              </ul>
              <button className={`btn btn-lg${region === 'australia' ? ' btn-white' : ' btn-accent'} region-card__btn`}>
                {region === 'australia' ? '✓ Selected' : "I'm an Australian Student →"}
              </button>
            </div>
          </div>

          {region && <p className="region-scroll-hint">↓ Scroll down to explore what Zenova offers for you</p>}
        </div>
        <div className="hero__wave">
          <svg viewBox="0 0 1440 80" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M0 40C360 80 720 0 1080 40C1260 60 1380 50 1440 46V80H0V40Z" fill="white"/>
          </svg>
        </div>
      </section>

      {/* ===== AUSTRALIA SPOTLIGHT ===== */}
      {region === 'australia' && (
        <section className="section au-spotlight">
          <div className="container">
            <div className="au-spotlight__inner">
              <div className="au-spotlight__left">
                <div className="badge au-badge">🇦🇺 For Australian Students</div>
                <h2>NAPLAN Certified Tutor for Maths & Science</h2>
                <p>Nisha Khurana is a <strong>NAPLAN-certified tutor</strong> with a Master's in Physics. Her approach is <strong>real, hands-on, and highly interactive</strong> — built to spark genuine curiosity.</p>
                <p>Whether your child is preparing for NAPLAN, aiming for the AMC, or training for Science and Maths Olympiads — Nisha's structured sessions will give them the edge.</p>
                <div className="au-spotlight__actions">
                  <Link href="/contact" className="btn btn-accent btn-lg">📅 Book a Free Trial</Link>
                  <Link href="/services" className="btn btn-outline btn-lg">View Australian Services →</Link>
                </div>
              </div>
              <div className="au-spotlight__right">
                <div className="au-exams-title"><span>🏆</span> Exam Preparation We Offer</div>
                <div className="au-exams-grid">
                  {australianExams.map(({ icon, name, desc }) => (
                    <div key={name} className="au-exam-card">
                      <span className="au-exam-icon">{icon}</span>
                      <div><strong>{name}</strong><small>{desc}</small></div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>
      )}

      {/* ===== STATS ===== */}
      <section className="stats-bar">
        <div className="container">
          <div className="stats-bar__grid">
            {stats.map(({ value, label }) => (
              <div key={label} className="stat-item">
                <span className="stat-value">{value}</span>
                <span className="stat-label">{label}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ===== SUBJECTS ===== */}
      <section className="section bg-light">
        <div className="container">
          <div className="section-header">
            <div className="badge">📚 What We Teach</div>
            <h2>Maths & Science — Our Speciality</h2>
            <p>Deep-dive tutoring in the two subjects that build analytical thinking and open doors to every career path.
              {region === 'australia' && ' Aligned to Australian curriculum and competitive exam standards.'}
            </p>
          </div>
          <div className="subjects-two-grid">
            {subjects.map(({ icon, title, desc, color }) => (
              <div key={title} className={`subject-card-large subject-card--${color}`}>
                <div className="subject-card-large__icon">{icon}</div>
                <div>
                  <h3>{title}</h3>
                  <p>{desc}</p>
                  <Link href="/services" className="subject-card__link">Explore topics →</Link>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ===== WHY ZENOVA ===== */}
      <section className="section">
        <div className="container">
          <div className="section-header">
            <div className="badge">✨ Why Choose Us</div>
            <h2>Why Students & Parents Love Zenova</h2>
            <p>More than tutoring — we build a foundation for lifelong learning in Maths and Science.</p>
          </div>
          <div className="grid-3">
            {benefits.map(({ icon, title, desc }) => (
              <div key={title} className="card benefit-card">
                <div className="benefit-card__icon">{icon}</div>
                <h3>{title}</h3>
                <p>{desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ===== METHODOLOGY ===== */}
      <section className="section methodology-section">
        <div className="container">
          <div className="methodology__inner">
            <div className="methodology__header">
              <div className="badge">🔄 Our Process</div>
              <h2>How We Teach</h2>
              <p>A real, interactive, and structured approach that takes students from confusion to confidence.</p>
              <Link href="/services" className="btn btn-primary" style={{ marginTop: '24px' }}>See All Services</Link>
            </div>
            <div className="methodology__steps">
              {methodology.map(({ step, title, desc }) => (
                <div key={step} className="method-step">
                  <div className="method-step__num">{step}</div>
                  <div><h3>{title}</h3><p>{desc}</p></div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ===== TESTIMONIAL PREVIEW ===== */}
      <section className="section bg-light">
        <div className="container">
          <div className="section-header">
            <div className="badge">💬 Student Stories</div>
            <h2>What Parents & Students Say</h2>
            <p>Real results in Maths & Science — hear it from the families we've helped.</p>
          </div>
          <div className="grid-3">
            {testimonialPreviews.map(({ quote, name, role, avatar }) => (
              <div key={name} className="card testimonial-preview-card">
                <div className="testimonial-stars">★★★★★</div>
                <p className="testimonial-quote">"{quote}"</p>
                <div className="testimonial-author">
                  <div className="testimonial-avatar">{avatar}</div>
                  <div><strong>{name}</strong><small>{role}</small></div>
                </div>
              </div>
            ))}
          </div>
          <div style={{ textAlign: 'center', marginTop: '48px' }}>
            <Link href="/testimonials" className="btn btn-outline btn-lg">Read All Success Stories →</Link>
          </div>
        </div>
      </section>

      {/* ===== CTA ===== */}
      <section className="section cta-section">
        <div className="container">
          <div className="cta-box">
            <div className="cta-box__content">
              <div className="badge" style={{ background: 'rgba(255,255,255,0.15)', color: 'white' }}>🎓 Start Today</div>
              <h2>Ready to Unlock Your Child's Full Potential in Maths & Science?</h2>
              <p>{region === 'australia'
                ? 'Book a free trial with Nisha — NAPLAN certified, highly interactive, and results-driven.'
                : 'Book a free, no-obligation trial class with Nisha Khurana and see the Zenova difference for yourself.'}
              </p>
              <div className="cta-box__actions">
                <Link href="/contact" className="btn btn-accent btn-lg">📅 Book Your Free Trial Class</Link>
                <Link href="/about" className="btn btn-white btn-lg">Meet Nisha →</Link>
              </div>
            </div>
            <div className="cta-box__shapes">
              <div className="cta-shape cta-shape-1" />
              <div className="cta-shape cta-shape-2" />
            </div>
          </div>
        </div>
      </section>

      {/* ===== QUICK CONTACT ===== */}
      <section className="section bg-light quick-contact-section">
        <div className="container">
          <div className="quick-contact__inner">
            <div className="quick-contact__info">
              <div className="badge">📬 Get in Touch</div>
              <h2>Have Questions? We'd Love to Hear From You.</h2>
              <p>Reach out and let's discuss how Nisha can help your child excel in Maths & Science.</p>
              <div className="quick-contact__details">
                <div className="contact-detail">
                  <span className="contact-detail__icon">📧</span>
                  <div><strong>Email Us</strong><span>hello@zenova.academy</span></div>
                </div>
                <div className="contact-detail">
                  <span className="contact-detail__icon">📱</span>
                  <div>
                    <strong>Call Us</strong>
                    <span>{region === 'australia' ? '+61 400 000 000' : '+91 98765 43210'}</span>
                  </div>
                </div>
              </div>
            </div>
            <div className="quick-contact__form">
              <form className="mini-form" onSubmit={e => e.preventDefault()}>
                <h3>Send a Quick Message</h3>
                <div className="form-group">
                  <label>Your Name</label>
                  <input type="text" placeholder="Enter your name" />
                </div>
                <div className="form-group">
                  <label>Phone / Email</label>
                  <input type="text" placeholder="Phone number or email" />
                </div>
                <div className="form-group">
                  <label>Message</label>
                  <textarea placeholder="Tell us about your child's needs in Maths or Science..." rows={3} />
                </div>
                <button type="submit" className="btn btn-primary" style={{ width: '100%', justifyContent: 'center' }}>
                  Send Message →
                </button>
              </form>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
