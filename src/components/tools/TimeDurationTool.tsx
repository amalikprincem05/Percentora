'use client';

import { useState } from 'react';
import { calcTimeDuration, TimeDurationResult, formatNumber } from '@/lib/calculators';

export default function TimeDurationTool() {
  const [startTime, setStartTime] = useState('21:30');
  const [endTime, setEndTime] = useState('06:15');
  const [useDates, setUseDates] = useState(false);
  const [startDate, setStartDate] = useState('2026-03-10');
  const [endDate, setEndDate] = useState('2026-03-11');
  const [result, setResult] = useState<TimeDurationResult | null>(() =>
    calcTimeDuration('21:30', '06:15')
  );
  const [error, setError] = useState<string | null>(null);
  const [copied, setCopied] = useState(false);

  const handleCalculate = (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setCopied(false);
    try {
      setResult(
        calcTimeDuration(
          startTime,
          endTime,
          useDates ? startDate : undefined,
          useDates ? endDate : undefined
        )
      );
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Invalid time values.');
    }
  };

  const handleReset = () => {
    setStartTime('');
    setEndTime('');
    setResult(null);
    setError(null);
    setCopied(false);
  };

  const handleCopy = () => {
    if (!result) return;
    navigator.clipboard.writeText(
      `Time Duration: ${result.hours}h ${result.minutes}m ${result.seconds}s (${formatNumber(result.totalHours, 2)} total hours)`
    );
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="surface-card p-4 p-md-5">
      <form onSubmit={handleCalculate}>
        <div className="form-check mb-3">
          <input id="timeUseDates" type="checkbox" className="form-check-input" checked={useDates} onChange={(e) => setUseDates(e.target.checked)} />
          <label htmlFor="timeUseDates" className="form-check-label small">
            Include calendar dates for multi-day durations
          </label>
        </div>

        <div className="row g-3">
          {useDates && (
            <div className="col-sm-6">
              <label htmlFor="timeStartDate" className="form-label fw-medium small">Start Date</label>
              <input id="timeStartDate" type="date" className="form-control form-control-lg" value={startDate} onChange={(e) => setStartDate(e.target.value)} required />
            </div>
          )}
          <div className="col-sm-6">
            <label htmlFor="timeStart" className="form-label fw-medium small">Start Time</label>
            <input id="timeStart" type="time" step="1" className="form-control form-control-lg" value={startTime} onChange={(e) => setStartTime(e.target.value)} required />
          </div>
          {useDates && (
            <div className="col-sm-6">
              <label htmlFor="timeEndDate" className="form-label fw-medium small">End Date</label>
              <input id="timeEndDate" type="date" className="form-control form-control-lg" value={endDate} onChange={(e) => setEndDate(e.target.value)} required />
            </div>
          )}
          <div className="col-sm-6">
            <label htmlFor="timeEnd" className="form-label fw-medium small">End Time</label>
            <input id="timeEnd" type="time" step="1" className="form-control form-control-lg" value={endTime} onChange={(e) => setEndTime(e.target.value)} required />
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
            <div className="small text-body-secondary text-uppercase fw-semibold mb-1">
              Elapsed Time Duration {result.crossedMidnight ? '(Overnight / Multi-Day)' : ''}
            </div>
            <div className="display-6 fw-bold text-primary result-number mb-2">
              {result.hours}h {result.minutes}m {result.seconds}s
            </div>
            <div className="small text-body-secondary">
              Total Hours: <strong>{formatNumber(result.totalHours, 2)}</strong> | Total Minutes: <strong>{formatNumber(result.totalMinutes, 1)}</strong> | Total Seconds: <strong>{result.totalSeconds.toLocaleString('en-US')}</strong>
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
