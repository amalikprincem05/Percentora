'use client';

import { useState } from 'react';
import { calcAgeDifference, AgeDifferenceResult } from '@/lib/calculators';

export default function AgeDifferenceTool() {
  const [dob1, setDob1] = useState('1992-03-10');
  const [dob2, setDob2] = useState('1996-09-24');
  const [result, setResult] = useState<AgeDifferenceResult | null>(() => calcAgeDifference('1992-03-10', '1996-09-24'));
  const [error, setError] = useState<string | null>(null);
  const [copied, setCopied] = useState(false);

  const handleCalculate = (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setCopied(false);
    try {
      setResult(calcAgeDifference(dob1, dob2));
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Invalid date selection.');
    }
  };

  const handleReset = () => {
    setDob1('');
    setDob2('');
    setResult(null);
    setError(null);
    setCopied(false);
  };

  const handleCopy = () => {
    if (!result) return;
    navigator.clipboard.writeText(
      `Age Difference: ${result.years} years, ${result.months} months, ${result.days} days (${result.totalDays.toLocaleString()} days)`
    );
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="surface-card p-4 p-md-5">
      <form onSubmit={handleCalculate}>
        <div className="row g-3">
          <div className="col-sm-6">
            <label htmlFor="diffDob1" className="form-label fw-medium small">First Birth Date</label>
            <input id="diffDob1" type="date" className="form-control form-control-lg" value={dob1} onChange={(e) => setDob1(e.target.value)} required />
          </div>
          <div className="col-sm-6">
            <label htmlFor="diffDob2" className="form-label fw-medium small">Second Birth Date</label>
            <input id="diffDob2" type="date" className="form-control form-control-lg" value={dob2} onChange={(e) => setDob2(e.target.value)} required />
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
            <div className="small text-body-secondary text-uppercase fw-semibold mb-1">Exact Age Gap</div>
            <div className="h2 fw-bold text-primary result-number mb-2">
              {result.years} Years, {result.months} Months, {result.days} Days
            </div>
            <div className="small text-body-secondary">
              Total Calendar Days: <strong>{result.totalDays.toLocaleString('en-US')}</strong> | Older Person: <strong>{result.olderPerson}</strong>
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
