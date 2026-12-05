'use client';

import { useState, FormEvent } from 'react';

export default function NewsletterForm() {
  const [email, setEmail] = useState('');
  const [status, setStatus] = useState<'idle' | 'loading' | 'success' | 'error'>('idle');
  const [feedback, setFeedback] = useState('');

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setStatus('loading');
    setFeedback('');

    try {
      const res = await fetch('/api/newsletter', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email }),
      });
      const data = await res.json();
      if (!res.ok || !data.success) {
        setStatus('error');
        setFeedback(data.error || 'Subscription failed.');
      } else {
        setStatus('success');
        setFeedback(data.message);
        setEmail('');
      }
    } catch {
      setStatus('error');
      setFeedback('Network error. Please try again.');
    }
  };

  return (
    <form onSubmit={handleSubmit} className="row g-2 justify-content-center">
      <div className="col-12 col-sm-8 col-md-6">
        <input
          type="email"
          required
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          placeholder="Enter your email for weekly math & savings tips"
          className="form-control form-control-lg"
          aria-label="Email address"
        />
      </div>
      <div className="col-12 col-sm-auto">
        <button type="submit" disabled={status === 'loading'} className="btn btn-brand btn-lg w-100 px-4">
          {status === 'loading' ? 'Subscribing...' : 'Subscribe'}
        </button>
      </div>
      {feedback && (
        <div className="col-12 mt-2">
          <div className={`small fw-medium ${status === 'success' ? 'text-success' : 'text-danger'}`}>
            {feedback}
          </div>
        </div>
      )}
    </form>
  );
}
