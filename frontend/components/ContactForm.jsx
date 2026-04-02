'use client';

import { useState } from 'react';
import { useContact } from '../hooks/useContact';

const subjects = ['Mathematics', 'Science', 'Both Maths & Science', 'Not Sure Yet'];
const grades = ['Class 1–3', 'Class 4–5', 'Class 6–8', 'Class 9–10'];
const sessionTypes = [
  'One-on-One Tutoring', 'Small Group Sessions', 'Exam Preparation',
  'Concept Clarity', 'Online Classes', 'NAPLAN Preparation',
  'Olympiad / Competition Prep', 'Not Sure Yet',
];

const EMPTY_FORM = { name: '', email: '', phone: '', subject: '', grade: '', sessionType: '', message: '' };

export default function ContactForm() {
  const [form, setForm] = useState(EMPTY_FORM);
  const { mutate, isPending, isSuccess, isError, reset } = useContact();

  const handleChange = e => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = e => {
    e.preventDefault();
    mutate(form, { onSuccess: () => setForm(EMPTY_FORM) });
  };

  if (isSuccess) {
    return (
      <div className="form-success">
        <div className="form-success__icon">🎉</div>
        <h3>Request Sent!</h3>
        <p>Nisha has been notified and will reach out within 24 hours to schedule your free trial class.</p>
        <button className="btn btn-primary" onClick={reset}>Submit Another Request</button>
      </div>
    );
  }

  return (
    <form className="contact-form" onSubmit={handleSubmit}>
      <div className="form-row">
        <div className="form-group">
          <label htmlFor="name">Full Name *</label>
          <input type="text" id="name" name="name" value={form.name} onChange={handleChange} placeholder="Your full name" required />
        </div>
        <div className="form-group">
          <label htmlFor="phone">Phone Number *</label>
          <input type="tel" id="phone" name="phone" value={form.phone} onChange={handleChange} placeholder="+91 XXXXX XXXXX" required />
        </div>
      </div>

      <div className="form-group">
        <label htmlFor="email">Email Address</label>
        <input type="email" id="email" name="email" value={form.email} onChange={handleChange} placeholder="your@email.com" />
      </div>

      <div className="form-row">
        <div className="form-group">
          <label htmlFor="subject">Subject</label>
          <select id="subject" name="subject" value={form.subject} onChange={handleChange}>
            <option value="">Select a subject</option>
            {subjects.map(s => <option key={s} value={s}>{s}</option>)}
          </select>
        </div>
        <div className="form-group">
          <label htmlFor="grade">Class Level</label>
          <select id="grade" name="grade" value={form.grade} onChange={handleChange}>
            <option value="">Select class</option>
            {grades.map(g => <option key={g} value={g}>{g}</option>)}
          </select>
        </div>
      </div>

      <div className="form-group">
        <label htmlFor="sessionType">What type of session are you looking for?</label>
        <select id="sessionType" name="sessionType" value={form.sessionType} onChange={handleChange}>
          <option value="">Select session type</option>
          {sessionTypes.map(t => <option key={t} value={t}>{t}</option>)}
        </select>
      </div>

      <div className="form-group">
        <label htmlFor="message">Tell us more (optional)</label>
        <textarea id="message" name="message" value={form.message} onChange={handleChange}
          placeholder="Describe the student's current challenges, goals, or specific topics they need help with..."
          rows={4}
        />
      </div>

      {isError && (
        <p className="form-error">⚠️ Something went wrong. Please try again or call us directly.</p>
      )}

      <button type="submit" className="btn btn-accent btn-lg"
        style={{ width: '100%', justifyContent: 'center' }} disabled={isPending}>
        {isPending ? <><span className="form-spinner" /> Sending…</> : '📅 Book Free Trial Class →'}
      </button>

      <p className="form-note">✓ No commitment required &nbsp;·&nbsp; ✓ 100% free &nbsp;·&nbsp; ✓ Nisha will call within 24 hrs</p>
    </form>
  );
}
