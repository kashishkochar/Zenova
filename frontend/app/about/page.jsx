import Link from 'next/link';

export const metadata = {
  title: 'About Nisha Khurana — M.Sc. Physics & NAPLAN Certified Tutor',
  description:
    'Meet Nisha Khurana, founder of Zenova. M.Sc. Physics graduate, NAPLAN certified tutor with 8+ years teaching Maths & Science to 500+ students across India and Australia.',
  openGraph: {
    title: 'About Nisha Khurana | Zenova',
    description: 'M.Sc. Physics · NAPLAN Certified · 8+ Years · 500+ Students across India & Australia.',
    url: 'https://zenova.academy/about',
  },
};

const credentials = [
  { icon: '🎓', label: 'M.Sc. Physics', detail: 'Masters in Physics' },
  { icon: '🇦🇺', label: 'NAPLAN Certified Tutor', detail: 'Maths & Science, Australia' },
  { icon: '⭐', label: '8+ Years Teaching', detail: 'Classes 1–10, India & Australia' },
  { icon: '🏆', label: '500+ Students Mentored', detail: 'India & Australia' },
];

const values = [
  { icon: '🎯', title: 'Deep Understanding Over Rote Learning', desc: 'Every student deserves to truly understand Maths and Science — not just memorize formulas. Our sessions build lasting mental models grounded in the "why".' },
  { icon: '⚡', title: 'Real & Highly Interactive Teaching', desc: "Nisha's approach is hands-on and engaging. Concepts are taught through real-world examples, visual aids, and live problem-solving — never passive listening." },
  { icon: '🚀', title: 'Growth Mindset First', desc: 'We celebrate effort, curiosity, and progress. Students are taught to see mistakes as stepping stones, building resilience alongside knowledge.' },
  { icon: '🤝', title: 'Partnership with Parents', desc: "We treat parents as partners. Regular updates, open communication, and shared milestones keep everyone aligned on the student's progress." },
];

const timeline = [
  { year: '2016', title: 'The Spark', desc: 'After completing her M.Sc. in Physics, Nisha began tutoring students struggling with Maths and Science in Delhi. The impact was immediate — and addictive.' },
  { year: '2018', title: 'Zenova Was Born', desc: "Zenova was formally launched as a structured Maths & Science tutoring brand, built around Nisha's concept-first, interactive teaching philosophy." },
  { year: '2020', title: 'Going Online', desc: 'Expanded to fully online tutoring, reaching students across India with the same warmth and rigour of in-person sessions — from Classes 1 to 10.' },
  { year: '2022', title: 'NAPLAN Certification & Australia', desc: 'Nisha earned her NAPLAN certification and began serving Australian students — offering expert preparation for NAPLAN, AMC, Olympiads, and more.' },
  { year: '2024', title: '500+ Students Strong', desc: 'Crossed 500 students mentored across India and Australia — with hundreds of success stories in board exams, NAPLAN, and competitive Maths & Science competitions.' },
  { year: 'Today', title: 'Growing Every Day', desc: 'Continuing to help students in India and Australia discover the joy of Maths and Science — one concept, one breakthrough at a time.' },
];

export default function AboutPage() {
  return (
    <main className="about-page">
      <section className="page-hero">
        <div className="container page-hero__inner">
          <div className="badge page-hero__badge">👋 About Zenova</div>
          <h1>Meet Nisha Khurana</h1>
          <p>M.Sc. Physics · NAPLAN Certified Tutor · Founder of Zenova · Passionate Educator for Classes 1–10</p>
        </div>
        <div className="hero__wave">
          <svg viewBox="0 0 1440 80" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M0 40C360 80 720 0 1080 40C1260 60 1380 50 1440 46V80H0V40Z" fill="white"/>
          </svg>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="about-intro">
            <div className="about-intro__avatar-wrap">
              <div className="about-intro__avatar"><span>👩‍🏫</span></div>
              <div className="about-intro__avatar-card">
                <strong>Nisha Khurana</strong>
                <span>Founder & Lead Tutor, Zenova</span>
                <div className="about-intro__rating">★★★★★ 4.9 / 5.0</div>
              </div>
              <div className="about-intro__tags">
                <span className="about-tag about-tag--blue">M.Sc. Physics</span>
                <span className="about-tag about-tag--au">🇦🇺 NAPLAN Certified</span>
                <span className="about-tag about-tag--green">Maths & Science</span>
              </div>
            </div>
            <div className="about-intro__content">
              <div className="badge">📖 My Story</div>
              <h2>A Physicist Who Believes Every Student Can Love Maths & Science</h2>
              <p>I'm Nisha Khurana — a Maths and Science tutor with a <strong>Master's degree in Physics</strong> and over 8 years of teaching experience. I founded Zenova with one belief: that every student has the potential to understand and even enjoy Maths and Science — they just need the right teacher.</p>
              <p>My approach is <strong>real, hands-on, and highly interactive</strong>. I don't teach from textbooks alone — I use everyday examples, experiments, visual tools, and live problem-solving to make abstract concepts click.</p>
              <p>I am also a <strong>NAPLAN certified tutor</strong>, serving Australian students with targeted preparation for NAPLAN, AMC, AMO, Math Kangaroo, and Science &amp; Maths Olympiads.</p>
              <div className="about-creds">
                {credentials.map(({ icon, label, detail }) => (
                  <div key={label} className="about-cred">
                    <span className="about-cred__icon">{icon}</span>
                    <div><strong>{label}</strong><small>{detail}</small></div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="section au-highlight-section">
        <div className="container">
          <div className="au-highlight-inner">
            <div className="au-highlight-left">
              <div className="naplan-flag-badge">🇦🇺 For Australian Students</div>
              <h2>NAPLAN Certified — Maths & Science Specialist</h2>
              <p>Nisha holds an official <strong>NAPLAN certification</strong> and has helped dozens of Australian students achieve standout results. Her sessions are specifically structured around Australian curriculum standards.</p>
              <div className="au-exams-list">
                {[
                  { icon: '📋', label: 'NAPLAN Preparation' },
                  { icon: '📐', label: 'AMC — Australian Mathematics Competition' },
                  { icon: '🏅', label: 'AMO — Australian Mathematics Olympiad' },
                  { icon: '🦘', label: 'Math Kangaroo' },
                  { icon: '🔭', label: 'Science Olympiad' },
                  { icon: '📝', label: 'SAT — Maths Focus' },
                ].map(({ icon, label }) => (
                  <div key={label} className="au-exam-item"><span>{icon}</span><span>{label}</span></div>
                ))}
              </div>
            </div>
            <div className="au-highlight-right">
              <div className="au-highlight-card">
                <div className="au-highlight-card__icon">🇦🇺</div>
                <h3>Why Australian Parents Choose Nisha</h3>
                <ul>
                  <li>✓ Officially NAPLAN certified</li>
                  <li>✓ Deep expertise in Maths & Science (M.Sc. Physics)</li>
                  <li>✓ Real-world, interactive teaching style</li>
                  <li>✓ Tailored prep for all major AU competitions</li>
                  <li>✓ Flexible online sessions — any state, any time</li>
                  <li>✓ Proven results across Years 1–10</li>
                </ul>
                <Link href="/contact" className="btn btn-accent" style={{ width: '100%', justifyContent: 'center', marginTop: '20px' }}>
                  Book a Free Trial →
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="section bg-light">
        <div className="container">
          <div className="mission-grid">
            <div className="mission-card mission-card--blue">
              <div className="mission-card__icon">🎯</div>
              <h3>Our Mission</h3>
              <p>To make quality, personalised Maths & Science education accessible to every student in India and Australia — building deep understanding, strong foundations, and lasting confidence.</p>
            </div>
            <div className="mission-card mission-card--accent">
              <div className="mission-card__icon">🌟</div>
              <h3>Our Vision</h3>
              <p>A world where every student walks into a Maths or Science exam with preparation, clarity, and genuine confidence — because they truly understand what they've learned.</p>
            </div>
            <div className="mission-card mission-card--green">
              <div className="mission-card__icon">💡</div>
              <h3>Teaching Philosophy</h3>
              <p>Real, interactive, concept-first. Nisha's Physics background means she teaches the "why" behind every formula — making Maths and Science intuitive, not intimidating.</p>
            </div>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="section-header">
            <div className="badge">🌱 What Drives Us</div>
            <h2>Our Core Values</h2>
            <p>These principles guide every Maths and Science session at Zenova — in India and Australia.</p>
          </div>
          <div className="grid-2">
            {values.map(({ icon, title, desc }) => (
              <div key={title} className="card value-card">
                <div className="value-card__icon">{icon}</div>
                <div><h3>{title}</h3><p>{desc}</p></div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section bg-light">
        <div className="container">
          <div className="section-header">
            <div className="badge">📅 Nisha's Journey</div>
            <h2>The Zenova Story</h2>
            <p>From a Physics graduate to a trusted Maths & Science tutor for students in India and Australia.</p>
          </div>
          <div className="timeline">
            {timeline.map(({ year, title, desc }, idx) => (
              <div key={year} className={`timeline-item${idx % 2 === 0 ? ' timeline-item--left' : ' timeline-item--right'}`}>
                <div className="timeline-item__content">
                  <span className="timeline-year">{year}</span>
                  <h3>{title}</h3>
                  <p>{desc}</p>
                </div>
                <div className="timeline-dot" />
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container" style={{ textAlign: 'center' }}>
          <div className="badge" style={{ marginBottom: '20px', display: 'inline-flex' }}>🤝 Let's Connect</div>
          <h2 style={{ marginBottom: '16px' }}>Ready to Start Your Journey with Nisha?</h2>
          <p style={{ color: 'var(--text-muted)', maxWidth: '480px', margin: '0 auto 40px' }}>
            Book a free trial class in Maths or Science and see the Zenova difference for yourself.
          </p>
          <div style={{ display: 'flex', gap: '16px', justifyContent: 'center', flexWrap: 'wrap' }}>
            <Link href="/contact" className="btn btn-accent btn-lg">📅 Book Free Trial Class</Link>
            <Link href="/services" className="btn btn-outline btn-lg">View Our Services →</Link>
          </div>
        </div>
      </section>
    </main>
  );
}
