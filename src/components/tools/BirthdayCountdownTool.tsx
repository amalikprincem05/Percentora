'use client';

import { useEffect, useState } from 'react';
import { calcBirthdayCountdown, BirthdayCountdownResult } from '@/lib/calculators';

export default function BirthdayCountdownTool() {
  const todayISO = new Date().toISOString().slice(0, 10);
  const [dob, setDob] = useState('1998-08-20');
  const [result, setResult] = useState<BirthdayCountdownResult | null>(() =>
    calcBirthdayCountdown('1998-08-20', todayISO)
  );
  const [liveTime, setLiveTime] = useState({ hours: 0, minutes: 0, seconds: 0 });
  const [error, setError] = useState<string | null>(null);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (!result) return;
    const updateClock = () => {
      const now = new Date();
      const [y, m, d] = result.nextBirthdayISO.split('-').map(Number);
      const target = new Date(y, m - 1, d, 0, 0, 0);
      const diffMs = Math.max(0, target.getTime() - now.getTime());
      const totalSec = Math.floor(diffMs / 1000);
      const hours = Math.floor((totalSec % 86400) / 3600);
      const minutes = Math.floor((totalSec % 3600) / 60);
      const seconds = totalSec % 60;
      setLiveTime({ hours, minutes, seconds });
    };
    updateClock();
    const timer = setInterval(updateClock, 1000);
    return () => clearInterval(timer);
  }, [result]);

  const handleCalculate = (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setCopied(false);
    try {
      const currentISO = new Date().toISOString().slice(0, 10);
      setResult(calcBirthdayCountdown(dob, currentISO));
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Invalid birth date.');
    }
  };

  const handleReset = () => {
    setDob('');
    setResult(null);
    setError(null);
    setCopied(false);
  };

  const handleCopy = () => {
    if (!result) return;
    navigator.clipboard.writeText(
      `Next Birthday: ${result.nextBirthdayISO} (${result.weekday}), ${result.remainingDays} days remaining`
    );
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="surface-card p-4 p-md-5">
      <form onSubmit={handleCalculate}>
        <div className="row g-3">
          <div className="col-sm-8">
            <label htmlFor="bdayDob" className="form-label fw-medium small">Your Date of Birth</label>
            <input id="bdayDob" type="date" className="form-control form-control-lg" value={dob} onChange={(e) => setDob(e.target.value)} required />
          </div>
        </div>

        <div className="d-flex flex-wrap gap-2 mt-4">
          <button type="submit" className="btn btn-brand px-4 py-2">Calculate</button>
          <button type="button" onClick={handleReset} className="btn btn-outline-secondary px-4 py-2">Reset</button>
          <button type="button" onClick={handleCopy} className="btn btn-outline-primary ms-auto px-3 py-2">
            <i className={`bi ${copied ? 'bi-check2' : 'bi-clipboard'} me-1`} />
            {copied ? 'Copied' : 'Copy Result'}
          </button>
        </div>
      </form>

      {error && <div className="alert alert-danger mt-4 mb-0">{error}</div>}

      {result && !error && (
        <div className="mt-4 pt-3 border-top">
          <div className="result-highlight-box p-4 mb-3">
            <div className="small text-body-secondary text-uppercase fw-semibold mb-1">Live Birthday Countdown</div>
            <div className="h2 fw-bold text-primary result-number mb-2">
              {result.isBirthdayToday
                ? 'Happy Birthday Today!'
                : `${result.remainingDays} Days, ${liveTime.hours}h ${liveTime.minutes}m ${liveTime.seconds}s`}
            </div>
            <div className="small text-body-secondary">
              Next Birthday: <strong>{result.nextBirthdayISO}</strong> | Weekday: <strong>{result.weekday}</strong> | Turning: <strong>{result.turningAge}</strong>
            </div>
          </div>
          <div className="formula-box p-3 mb-3 small">
            <strong>Formula:</strong> {result.formula}
          </div>
          <h6 className="fw-semibold small text-uppercase text-body-secondary">Step-by-Step Breakdown</h6>
          <ol className="small mb-0 ps-3">
            {result.steps.map((step, i) => <li key={i} className="mb-1">{step}</li>)}
          </ol>
        </div>
      )}
    </div>
  );
}
