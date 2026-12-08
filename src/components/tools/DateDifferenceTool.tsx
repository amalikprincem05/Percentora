'use client';

import { useState } from 'react';
import { calcDateDifference, DateDifferenceResult } from '@/lib/calculators';

export default function DateDifferenceTool() {
  const [startDate, setStartDate] = useState('2026-01-01');
  const [endDate, setEndDate] = useState('2026-12-31');
  const [inclusive, setInclusive] = useState(false);
  const [result, setResult] = useState<DateDifferenceResult | null>(() =>
    calcDateDifference('2026-01-01', '2026-12-31', false)
  );
  const [error, setError] = useState<string | null>(null);
  const [copied, setCopied] = useState(false);

  const handleCalculate = (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setCopied(false);
    try {
      setResult(calcDateDifference(startDate, endDate, inclusive));
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Invalid dates.');
    }
  };

  const handleReset = () => {
    setStartDate('');
    setEndDate('');
    setInclusive(false);
    setResult(null);
    setError(null);
    setCopied(false);
  };

  const handleCopy = () => {
    if (!result) return;
    navigator.clipboard.writeText(
      `Date Difference: ${result.totalDays.toLocaleString()} days (${result.years}y ${result.months}m ${result.days}d)`
    );
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="surface-card p-4 p-md-5">
      <form onSubmit={handleCalculate}>
        <div className="row g-3">
          <div className="col-sm-6">
            <label htmlFor="dateDiffStart" className="form-label fw-medium small">Start Date</label>
            <input id="dateDiffStart" type="date" className="form-control form-control-lg" value={startDate} onChange={(e) => setStartDate(e.target.value)} required />
          </div>
          <div className="col-sm-6">
            <label htmlFor="dateDiffEnd" className="form-label fw-medium small">End Date</label>
            <input id="dateDiffEnd" type="date" className="form-control form-control-lg" value={endDate} onChange={(e) => setEndDate(e.target.value)} required />
          </div>
          <div className="col-12">
            <div className="form-check">
              <input id="dateInclusive" type="checkbox" className="form-check-input" checked={inclusive} onChange={(e) => setInclusive(e.target.checked)} />
              <label htmlFor="dateInclusive" className="form-check-label small">
                Include end date in count (+1 day inclusive calculation)
              </label>
            </div>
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
            <div className="small text-body-secondary text-uppercase fw-semibold mb-1">Total Duration Between Dates</div>
            <div className="display-6 fw-bold text-primary result-number mb-2">
              {result.totalDays.toLocaleString('en-US')} Days
            </div>
            <div className="small text-body-secondary">
              Calendar Span: <strong>{result.years}y {result.months}m {result.days}d</strong> | Weeks: <strong>{result.weeks.toLocaleString('en-US')}w {result.remainingDaysAfterWeeks}d</strong>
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
