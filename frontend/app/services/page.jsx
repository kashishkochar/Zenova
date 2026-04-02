import Link from 'next/link';

export const metadata = {
  title: 'Tutoring Services — One-on-One, Exam Prep, Online Classes',
  description:
    'Explore Zenova\'s tutoring services: one-on-one sessions, small groups, exam preparation, concept clarity, and online live classes for Maths & Science, Classes 1–12.',
  openGraph: {
    title: 'Tutoring Services | Zenova',
    description: 'One-on-one, group sessions, exam prep & online classes for Maths & Science — Classes 1–12.',
    url: 'https://zenova.academy/services',
  },
};

const services = [
  { icon: '👤', title: 'One-on-One Tutoring', desc: 'Dedicated, personalized sessions with complete focus on your child. We identify gaps, explain concepts in the student\'s own learning language, and build a strong foundation.', features: ['Fully personalized curriculum', 'Flexible scheduling', 'Progress tracked each session', 'Homework help included'], badge: 'Most Popular', color: 'blue' },
  { icon: '👥', title: 'Small Group Sessions', desc: 'Learn alongside 2–4 peers in a collaborative environment. Discussions, peer learning, and shared problem-solving — at a more affordable price point.', features: ['2–4 students per group', 'Collaborative learning', 'Group discussions & debates', 'Shared progress reviews'], badge: 'Great Value', color: 'green' },
  { icon: '📋', title: 'Exam Preparation', desc: 'Targeted preparation for board exams, competitive exams, and school tests. Mock tests, paper patterns, time management, and exam-day strategies.', features: ['Full syllabus revision', 'Previous year paper practice', 'Mock tests & analysis', 'Exam strategy coaching'], badge: 'High Impact', color: 'accent' },
  { icon: '💡', title: 'Concept Clarity Sessions', desc: 'Struggling with one specific topic or chapter? Our focused concept clarity sessions dig deep into one area until the student truly understands it.', features: ['Topic-specific deep dives', 'Multi-angle explanations', 'Visual aids & examples', 'No rush, full clarity'], badge: 'Focused', color: 'purple' },
  { icon: '🌐', title: 'Online Live Classes', desc: "Full interactive tutoring from the comfort of home. Live whiteboard, screen sharing, recorded sessions — everything you'd get in person, online.", features: ['Live interactive sessions', 'Digital whiteboard tools', 'Session recordings available', 'Available pan-India'], badge: 'Available Everywhere', color: 'teal' },
  { icon: '🚀', title: 'Confidence & Study Skills', desc: 'Beyond academics — we help students build study habits, manage time, reduce exam anxiety, and develop a growth mindset for lifelong learning.', features: ['Study planning & schedules', 'Mindset & confidence building', 'Stress & anxiety management', 'Goal setting with students'], badge: 'Holistic', color: 'rose' },
];

const subjects = [
  { icon: '📐', name: 'Mathematics', topics: ['Arithmetic & Algebra', 'Geometry & Mensuration', 'Trigonometry', 'Calculus & Statistics', 'Number Systems'] },
  { icon: '⚛️', name: 'Physics', topics: ['Mechanics & Motion', 'Electricity & Magnetism', 'Optics & Light', 'Modern Physics', 'Thermodynamics'] },
  { icon: '🧪', name: 'Chemistry', topics: ['Organic Chemistry', 'Inorganic Chemistry', 'Physical Chemistry', 'Periodic Table', 'Chemical Reactions'] },
  { icon: '🌿', name: 'Biology', topics: ['Cell Biology', 'Human Anatomy', 'Plant Biology', 'Genetics & Evolution', 'Ecology'] },
  { icon: '📖', name: 'English', topics: ['Grammar & Writing', 'Reading Comprehension', 'Literature Analysis', 'Essay Writing', 'Vocabulary Building'] },
  { icon: '💻', name: 'Computer Science', topics: ['Programming Basics', 'Algorithms', 'Data Structures', 'Web Fundamentals', 'Digital Literacy'] },
];

const grades = [
  { range: 'Grades 1–5', label: 'Primary School', desc: 'Building foundational skills in Math, English, and Science through playful, engaging methods.' },
  { range: 'Grades 6–8', label: 'Middle School', desc: 'Strengthening core concepts, building study habits, and preparing for high school rigor.' },
  { range: 'Grades 9–10', label: 'High School', desc: 'Board exam preparation, deep concept coverage, and developing exam temperament.' },
  { range: 'Grades 11–12', label: 'Senior Secondary', desc: 'Advanced subject mastery, competitive exam prep, and college readiness.' },
];

const faqs = [
  { q: 'How do I get started with Zenova?', a: "Simply book a free trial class through our contact page. We'll schedule a diagnostic session to understand your child's needs and recommend the right plan." },
  { q: 'How long is each session?', a: 'Standard sessions are 60 minutes. For exam preparation, extended 90-minute sessions are also available.' },
  { q: 'Are online sessions as effective as offline?', a: 'Absolutely. Our online sessions use interactive digital whiteboards, screen sharing, and real-time problem solving — just as engaging as in-person teaching.' },
  { q: 'Can I reschedule a session?', a: 'Yes, with at least 12 hours advance notice, sessions can be rescheduled without any penalty.' },
  { q: 'Do you provide study materials?', a: 'Yes! Practice worksheets, notes, and curated resource links are shared with students regularly.' },
  { q: 'How soon can I see results?', a: 'Most students notice improved clarity and confidence within the first 2–3 sessions. Measurable grade improvement typically appears within 6–8 weeks.' },
];

export default function ServicesPage() {
  return (
    <main className="services-page">
      <section className="page-hero">
        <div className="container page-hero__inner">
          <div className="badge page-hero__badge">🎓 What We Offer</div>
          <h1>Our Services</h1>
          <p>Comprehensive, personalized tutoring solutions designed to meet every student's unique academic needs.</p>
        </div>
        <div className="hero__wave">
          <svg viewBox="0 0 1440 80" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M0 40C360 80 720 0 1080 40C1260 60 1380 50 1440 46V80H0V40Z" fill="white"/>
          </svg>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="section-header">
            <div className="badge">📋 Service Types</div>
            <h2>Choose What Fits You Best</h2>
            <p>From intensive one-on-one sessions to flexible online classes — we have something for every learner.</p>
          </div>
          <div className="services-grid">
            {services.map(({ icon, title, desc, features, badge, color }) => (
              <div key={title} className={`service-card service-card--${color}`}>
                {badge && <span className="service-badge">{badge}</span>}
                <div className="service-card__icon">{icon}</div>
                <h3>{title}</h3>
                <p>{desc}</p>
                <ul className="service-features">
                  {features.map(f => <li key={f}><span className="service-check">✓</span>{f}</li>)}
                </ul>
                <Link href="/contact" className="btn btn-outline service-card__btn">Book a Session →</Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section bg-light">
        <div className="container">
          <div className="section-header">
            <div className="badge">📚 Subjects</div>
            <h2>Subjects We Teach</h2>
            <p>Expert tutoring across all core academic subjects — from foundational to advanced levels.</p>
          </div>
          <div className="subjects-detail-grid">
            {subjects.map(({ icon, name, topics }) => (
              <div key={name} className="subject-detail-card card">
                <div className="subject-detail-card__header">
                  <span className="subject-detail-icon">{icon}</span>
                  <h3>{name}</h3>
                </div>
                <ul className="subject-topics">
                  {topics.map(t => <li key={t}><span className="topic-dot" />{t}</li>)}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="section-header">
            <div className="badge">🎒 Grade Levels</div>
            <h2>From Primary to Senior Secondary</h2>
            <p>We teach students from Grade 1 all the way through Grade 12 with age-appropriate methods.</p>
          </div>
          <div className="grid-4">
            {grades.map(({ range, label, desc }) => (
              <div key={range} className="grade-card card">
                <div className="grade-card__range">{range}</div>
                <strong>{label}</strong>
                <p>{desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section bg-light">
        <div className="container">
          <div className="section-header">
            <div className="badge">❓ FAQs</div>
            <h2>Frequently Asked Questions</h2>
            <p>Quick answers to the questions parents and students ask most.</p>
          </div>
          <div className="faq-grid">
            {faqs.map(({ q, a }) => (
              <div key={q} className="faq-card card">
                <h4>{q}</h4>
                <p>{a}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container" style={{ textAlign: 'center' }}>
          <h2 style={{ marginBottom: '16px' }}>Not Sure Which Plan is Right?</h2>
          <p style={{ color: 'var(--text-muted)', marginBottom: '40px', maxWidth: '460px', margin: '0 auto 40px' }}>
            Let's have a free 30-minute conversation. We'll help you find the perfect fit.
          </p>
          <Link href="/contact" className="btn btn-accent btn-lg">📅 Book a Free Consultation</Link>
        </div>
      </section>
    </main>
  );
}
