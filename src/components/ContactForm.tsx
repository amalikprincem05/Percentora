'use client';

import { useState, FormEvent } from 'react';

export default function ContactForm() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [subject, setSubject] = useState('');
  const [message, setMessage] = useState('');
  const [website, setWebsite] = useState(''); // Honeypot
  const [status, setStatus] = useState<'idle' | 'submitting' | 'success' | 'error'>('idle');
  const [feedback, setFeedback] = useState('');

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setStatus('submitting');
    setFeedback('');

    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ name, email, subject, message, website }),
      });

      const data = await res.json();
      if (!res.ok || !data.success) {
        setStatus('error');
        setFeedback(data.error || 'Could not send message.');
      } else {
        setStatus('success');
        setFeedback(data.message);
        setName('');
        setEmail('');
        setSubject('');
        setMessage('');
      }
    } catch {
      setStatus('error');
      setFeedback('Network error. Please check your connection and try again.');
    }
  };

  return (
    <form onSubmit={handleSubmit} className="surface-card p-4 p-md-5">
      {/* Hidden anti-spam honeypot field */}
      <div style={{ display: 'none' }} aria-hidden="true">
        <label htmlFor="website">Website</label>
        <input
          id="website"
          type="text"
          tabIndex={-1}
          autoComplete="off"
          value={website}
          onChange={(e) => setWebsite(e.target.value)}
        />
      </div>

      <div className="row g-3">
        <div className="col-md-6">
          <label className="form-label fw-semibold">Full Name *</label>
          <input
            type="text"
            required
            minLength={2}
            maxLength={100}
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Alex Morgan"
            className="form-control"
          />
        </div>
        <div className="col-md-6">
          <label className="form-label fw-semibold">Email Address *</label>
          <input
            type="email"
            required
            maxLength={150}
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="alex@example.com"
            className="form-control"
          />
        </div>
        <div className="col-12">
          <label className="form-label fw-semibold">Subject *</label>
          <input
            type="text"
            required
            minLength={3}
            maxLength={160}
            value={subject}
            onChange={(e) => setSubject(e.target.value)}
            placeholder="Feedback, formula suggestion, or bug report"
            className="form-control"
          />
        </div>
        <div className="col-12">
          <label className="form-label fw-semibold">Message *</label>
          <textarea
            rows={5}
            required
            minLength={10}
            maxLength={3000}
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            placeholder="How can we help you?"
            className="form-control"
          />
        </div>
      </div>

      <button
        type="submit"
        disabled={status === 'submitting'}
        className="btn btn-brand btn-lg mt-4 px-5"
      >
        {status === 'submitting' ? 'Sending...' : 'Send Message'}
      </button>

      {feedback && (
        <div
          className={`alert mt-4 mb-0 ${status === 'success' ? 'alert-success' : 'alert-danger'}`}
          role="alert"
        >
          {feedback}
        </div>
      )}
    </form>
  );
}
