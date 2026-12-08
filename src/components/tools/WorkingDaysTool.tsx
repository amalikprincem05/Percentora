'use client';

import { useState } from 'react';
import { calcWorkingDays, WorkingDaysResult } from '@/lib/calculators';

const DAYS_OPTIONS = [
  { id: 0, label: 'Sun' },
  { id: 1, label: 'Mon' },
  { id: 2, label: 'Tue' },
  { id: 3, label: 'Wed' },
  { id: 4, label: 'Thu' },
  { id: 5, label: 'Fri' },
  { id: 6, label: 'Sat' },
];

export default function WorkingDaysTool() {
  const [startDate, setStartDate] = useState('2026-03-01');
  const [endDate, setEndDate] = useState('2026-03-31');
  const [weekends, setWeekends] = useState<number[]>([0, 6]);
  const [holidaysText, setHolidaysText] = useState('');
  const [result, setResult] = useState<WorkingDaysResult | null>(() =>
    calcWorkingDays('2026-03-01', '2026-03-31', [0, 6], [], true)
  );
  const [error, setError] = useState<string | null>(null);
  const [copied, setCopied] = useState(false);

  const toggleWeekend = (dayId: number) => {
    setWeekends((prev) =>
      prev.includes(dayId) ? prev.filter((d) => d !== dayId) : [...prev, dayId]
    );
  };

  const handleCalculate = (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setCopied(false);
    try {
      const holidays = holidaysText
        .split(/[\n,]+/)
        .map((s) => s.trim())
        .filter(Boolean);
      setResult(calcWorkingDays(startDate, endDate, weekends, holidays, true));
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Invalid working days parameters.');
    }
  };

  const handleReset = () => {
    setStartDate('');
    setEndDate('');
    setWeekends([0, 6]);
    setHolidaysText('');
    setResult(null);
    setError(null);
    setCopied(false);
  };

  const handleCopy = () => {
    if (!result) return;
    navigator.clipboard.writeText(
      `Working Days: ${result.workingDays} business days (${result.weekendDays} weekend days, ${result.holidayDaysExcluded} holidays excluded)`
    );
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="surface-card p-4 p-md-5">
      <form onSubmit={handleCalculate}>
        <div className="row g-3">
          <div className="col-sm-6">
            <label htmlFor="workStart" className="form-label fw-medium small">Start Date</label>
            <input id="workStart" type="date" className="form-control form-control-lg" value={startDate} onChange={(e) => setStartDate(e.target.value)} required />
          </div>
          <div className="col-sm-6">
            <label htmlFor="workEnd" className="form-label fw-medium small">End Date</label>
            <input id="workEnd" type="date" className="form-control form-control-lg" value={endDate} onChange={(e) => setEndDate(e.target.value)} required />
          </div>
          <div className="col-12">
            <label className="form-label fw-medium small d-block">Weekend Days (Non-Working)</label>
            <div className="d-flex flex-wrap gap-2">
              {DAYS_OPTIONS.map((d) => (
                <button
                  key={d.id}
                  type="button"
                  onClick={() => toggleWeekend(d.id)}
                  className={`btn btn-sm ${weekends.includes(d.id) ? 'btn-primary' : 'btn-outline-secondary'}`}
                >
                  {d.label}
                </button>
              ))}
            </div>
          </div>
          <div className="col-12">
            <label htmlFor="workHolidays" className="form-label fw-medium small">
              Custom Holidays (Optional, YYYY-MM-DD separated by commas)
            </label>
            <input
              id="workHolidays"
              type="text"
              className="form-control"
              placeholder="e.g. 2026-03-17, 2026-03-25"
              value={holidaysText}
              onChange={(e) => setHolidaysText(e.target.value)}
            />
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
            <div className="small text-body-secondary text-uppercase fw-semibold mb-1">Total Business / Working Days</div>
            <div className="display-6 fw-bold text-primary result-number mb-2">
              {result.workingDays} Working Days
            </div>
            <div className="small text-body-secondary">
              Calendar Days: <strong>{result.totalCalendarDays}</strong> | Weekends: <strong>{result.weekendDays}</strong> | Holidays: <strong>{result.holidayDaysExcluded}</strong>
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
