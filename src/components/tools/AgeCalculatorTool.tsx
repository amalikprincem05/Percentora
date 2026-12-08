'use client';

import { useState } from 'react';
import { calcAge, AgeResult } from '@/lib/calculators';

export default function AgeCalculatorTool() {
  const todayISO = new Date().toISOString().slice(0, 10);
  const [dob, setDob] = useState('1996-05-15');
  const [asOf, setAsOf] = useState(todayISO);
  const [result, setResult] = useState<AgeResult | null>(() => calcAge('1996-05-15', todayISO));
  const [error, setError] = useState<string | null>(null);
  const [copied, setCopied] = useState(false);

  const handleCalculate = (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setCopied(false);
    try {
      setResult(calcAge(dob, asOf));
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Invalid date selection.');
    }
  };

  const handleReset = () => {
    setDob('');
    setAsOf(todayISO);
    setResult(null);
    setError(null);
    setCopied(false);
  };

  const handleCopy = () => {
    if (!result) return;
    navigator.clipboard.writeText(
      `Exact Age: ${result.years} years, ${result.months} months, ${result.days} days (${result.totalDays.toLocaleString()} total days)`
    );
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="surface-card p-4 p-md-5">
      <form onSubmit={handleCalculate}>
        <div className="row g-3">
          <div className="col-sm-6">
            <label htmlFor="ageDob" className="form-label fw-medium small">Date of Birth</label>
            <input id="ageDob" type="date" className="form-control form-control-lg" value={dob} onChange={(e) => setDob(e.target.value)} required />
          </div>
          <div className="col-sm-6">
            <label htmlFor="ageAsOf" className="form-label fw-medium small">Calculate Age As Of Date</label>
            <input id="ageAsOf" type="date" className="form-control form-control-lg" value={asOf} onChange={(e) => setAsOf(e.target.value)} required />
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
            <div className="small text-body-secondary text-uppercase fw-semibold mb-1">Exact Chronological Age</div>
            <div className="h2 fw-bold text-primary result-number mb-2">
              {result.years} Years, {result.months} Months, {result.days} Days
            </div>
            <div className="row g-2 small text-body-secondary">
              <div className="col-sm-4">Total Days Lived: <strong>{result.totalDays.toLocaleString('en-US')}</strong></div>
              <div className="col-sm-4">Total Weeks: <strong>{result.totalWeeks.toLocaleString('en-US')}</strong></div>
              <div className="col-sm-4">Next Birthday: <strong>{result.nextBirthdayDate} ({result.daysUntilNextBirthday}d)</strong></div>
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
