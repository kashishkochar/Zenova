import Link from 'next/link';

export const metadata = {
  title: 'Student Success Stories & Testimonials',
  description:
    '500+ students helped. Read real testimonials from parents and students who transformed their Maths & Science results with Zenova tutoring across India and Australia.',
  openGraph: {
    title: 'Success Stories | Zenova',
    description: '95% grade improvement rate. Real stories from 500+ students across India and Australia.',
    url: 'https://zenova.academy/testimonials',
  },
};

const testimonials = [
  { quote: 'My daughter went from failing Maths to scoring 88% in just 3 months. The way concepts are explained at Zenova is truly exceptional. She actually looks forward to her sessions now!', name: 'Priya Mehta', role: 'Parent of Class 9 Student', avatar: 'PM', subject: 'Mathematics', improvement: 'F → 88%' },
  { quote: 'Science used to feel impossible for my son. After just 6 weeks with Zenova, he started solving problems on his own and stopped dreading his Science tests.', name: 'Arjun Singh', role: 'Parent of Class 7 Student', avatar: 'AS', subject: 'Science', improvement: '52% → 84%' },
  { quote: "Zenova isn't just tutoring — it's mentoring. My son's confidence has grown so much alongside his grades. He no longer fears exams. That's priceless.", name: 'Rekha Sharma', role: 'Parent of Class 7 Student', avatar: 'RS', subject: 'Maths & Science', improvement: '61% → 85%' },
  { quote: 'My son had been struggling with Maths since Class 6. After joining Zenova in Class 8, he finally understood fractions, algebra, and geometry. His boards score improved by 30 marks.', name: 'Vikram Patel', role: 'Parent of Class 8 Student', avatar: 'VP', subject: 'Mathematics', improvement: '55% → 87%' },
  { quote: 'As a working parent, I was skeptical about online tutoring. But the Science sessions are so engaging and interactive. My child is always excited for the next one.', name: 'Ananya Krishnan', role: 'Parent of Class 5 Student', avatar: 'AK', subject: 'Science', improvement: 'Huge confidence boost' },
  { quote: 'My daughter used to cry before Maths tests. Now she actually enjoys solving problems. The tutor\'s patience and step-by-step method made all the difference.', name: 'Sunita Verma', role: 'Parent of Class 4 Student', avatar: 'SV', subject: 'Mathematics', improvement: 'D → B+' },
  { quote: "What I love about Zenova is the way Science is taught — through real-life examples and experiments. My son finally understands why things happen, not just what happens.", name: 'Rohan Desai', role: 'Parent of Class 6 Student', avatar: 'RD', subject: 'Science', improvement: '58% → 81%' },
  { quote: "My Class 10 board prep was completely handled by Zenova. Maths was my weakest subject and I ended up scoring 92. I couldn't believe it!", name: 'Ishaan Kapoor', role: 'Class 10 Student', avatar: 'IK', subject: 'Mathematics', improvement: '63% → 92%' },
  { quote: 'Three of my children — Class 3, 6, and 9 — have all been tutored by Zenova for Maths and Science. Every single one improved. We are lifelong fans.', name: 'Deepa Nair', role: 'Parent of 3 Students', avatar: 'DN', subject: 'Maths & Science', improvement: 'All 3 improved 20%+' },
];

const successStories = [
  { icon: '🏆', title: 'From Failing to Topper', story: 'Riya joined Zenova in Class 10 failing Mathematics. Over 6 months of personalized sessions focused on concept clarity and board exam practice, she scored 82% — and credits Zenova for completely changing her relationship with Maths.', subject: 'Mathematics', grade: 'Class 10' },
  { icon: '🔬', title: 'Science Made Simple', story: "Aarav had been averaging 50% in Science since Class 6. Through Zenova's real-world teaching approach — using experiments and examples — he developed genuine curiosity and scored 89% in his Class 8 annual exams.", subject: 'Science', grade: 'Class 8' },
  { icon: '📈', title: 'From Anxious to Confident', story: 'Meera had severe Maths anxiety that held back her true potential. Her Zenova sessions combined concept clarity with mindset coaching. She went from dreading Maths to scoring 85 in her Class 9 finals — and smiling about it.', subject: 'Mathematics', grade: 'Class 9' },
];

export default function TestimonialsPage() {
  return (
    <main className="testimonials-page">
      <section className="page-hero">
        <div className="container page-hero__inner">
          <div className="badge page-hero__badge">💬 Student Stories</div>
          <h1>Real Students. Real Results.</h1>
          <p>Hear from parents and students (Classes 1–10) whose Maths & Science journeys were transformed through Zenova.</p>
        </div>
        <div className="hero__wave">
          <svg viewBox="0 0 1440 80" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M0 40C360 80 720 0 1080 40C1260 60 1380 50 1440 46V80H0V40Z" fill="white"/>
          </svg>
        </div>
      </section>

      <section className="testi-stats-bar">
        <div className="container">
          <div className="testi-stats-grid">
            <div className="testi-stat"><span>500+</span><p>Students Helped</p></div>
            <div className="testi-stat"><span>95%</span><p>Report Grade Improvement</p></div>
            <div className="testi-stat"><span>4.9★</span><p>Average Rating</p></div>
            <div className="testi-stat"><span>8+</span><p>Years of Excellence</p></div>
          </div>
        </div>
      </section>

      <section className="section bg-light">
        <div className="container">
          <div className="section-header">
            <div className="badge">🌟 Featured Stories</div>
            <h2>Transformation Stories</h2>
            <p>More than grades — these are stories of confidence, clarity, and growth.</p>
          </div>
          <div className="grid-3">
            {successStories.map(({ icon, title, story, subject, grade }) => (
              <div key={title} className="card success-story-card">
                <div className="success-story__icon">{icon}</div>
                <div className="success-story__meta">
                  <span className="success-story__subject">{subject}</span>
                  <span className="success-story__grade">{grade}</span>
                </div>
                <h3>{title}</h3>
                <p>{story}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="section-header">
            <div className="badge">🗣️ Parent & Student Reviews</div>
            <h2>What Our Community Says</h2>
            <p>Unfiltered, heartfelt words from the families and students we've had the privilege of working with.</p>
          </div>
          <div className="testimonials-masonry">
            {testimonials.map(({ quote, name, role, avatar, subject, improvement }) => (
              <div key={name} className="testimonial-card card">
                <div className="testimonial-card__top">
                  <div className="testimonial-stars">★★★★★</div>
                  <div className="testimonial-improvement">{improvement}</div>
                </div>
                <p className="testimonial-quote">"{quote}"</p>
                <div className="testimonial-card__footer">
                  <div className="testimonial-avatar">{avatar}</div>
                  <div>
                    <strong>{name}</strong>
                    <small>{role}</small>
                    <span className="testimonial-subject-tag">{subject}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section bg-light">
        <div className="container" style={{ textAlign: 'center' }}>
          <div className="badge" style={{ marginBottom: '20px', display: 'inline-flex' }}>✨ Your Story Awaits</div>
          <h2 style={{ marginBottom: '16px' }}>Be the Next Success Story</h2>
          <p style={{ color: 'var(--text-muted)', maxWidth: '480px', margin: '0 auto 40px' }}>
            Join the hundreds of students who've transformed their academic journey with Zenova. Start with a free trial.
          </p>
          <Link href="/contact" className="btn btn-accent btn-lg">📅 Book Your Free Trial Today</Link>
        </div>
      </section>
    </main>
  );
}
