'use client';

import { useState } from 'react';
import {
  calcPercentageChange,
  calcApplyPercentageChange,
  formatNumber,
} from '@/lib/calculators';

function parseStrictNumber(raw: string): number | null {
  const trimmed = raw.trim();
  if (trimmed === '' || trimmed === '-' || trimmed === '.' || trimmed === '-.') {
    return null;
  }
  return Number(trimmed);
}

export default function PercentageChangeTool() {
  const [tab, setTab] = useState<'compare' | 'apply'>('compare');
  const [initialVal, setInitialVal] = useState<string>('120');
  const [finalVal, setFinalVal] = useState<string>('156');

  const [baseVal, setBaseVal] = useState<string>('250');
  const [changePercent, setChangePercent] = useState<string>('15');
  const [directionMode, setDirectionMode] = useState<'increase' | 'decrease'>('increase');
  const [copied, setCopied] = useState(false);

  let compareRes = null;
  let applyRes = null;
  let error = '';

  if (tab === 'compare') {
    const a = parseStrictNumber(initialVal);
    const b = parseStrictNumber(finalVal);

    if (initialVal.trim() !== '' && Number.isNaN(a)) {
      error = 'Please enter a valid number for Initial Value.';
    } else if (finalVal.trim() !== '' && Number.isNaN(b)) {
      error = 'Please enter a valid number for Final Value.';
    } else if (a !== null && b !== null) {
      try {
        compareRes = calcPercentageChange(a, b);
      } catch (e: unknown) {
        error = e instanceof Error ? e.message : 'Invalid input.';
      }
    }
  } else {
    const base = parseStrictNumber(baseVal);
    const pct = parseStrictNumber(changePercent);

    if (baseVal.trim() !== '' && Number.isNaN(base)) {
      error = 'Please enter a valid number for Starting Value.';
    } else if (changePercent.trim() !== '' && Number.isNaN(pct)) {
      error = 'Please enter a valid number for Percentage.';
    } else if (base !== null && pct !== null) {
      try {
        applyRes = calcApplyPercentageChange(base, pct, directionMode);
      } catch (e: unknown) {
        error = e instanceof Error ? e.message : 'Invalid input.';
      }
    }
  }

  const handleReset = () => {
    setInitialVal('');
    setFinalVal('');
    setBaseVal('');
    setChangePercent('');
    setCopied(false);
  };

  const handleCopy = async (text: string) => {
    try {
      await navigator.clipboard.writeText(text);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  };

  return (
    <div className="surface-card p-4 p-md-5">
      <div className="btn-group w-100 mb-4" role="group">
        <button
          type="button"
          onClick={() => setTab('compare')}
          className={`btn ${tab === 'compare' ? 'btn-brand' : 'btn-outline-primary'}`}
        >
          Compare Two Values
        </button>
        <button
          type="button"
          onClick={() => setTab('apply')}
          className={`btn ${tab === 'apply' ? 'btn-brand' : 'btn-outline-primary'}`}
        >
          Apply % Increase / Decrease
        </button>
      </div>

      {tab === 'compare' ? (
        <div className="row g-3">
          <div className="col-md-6">
            <label className="form-label fw-semibold">Initial Value (Old)</label>
            <input
              type="number"
              step="any"
              value={initialVal}
              onChange={(e) => setInitialVal(e.target.value)}
              placeholder="e.g., 120"
              className="form-control form-control-lg"
            />
          </div>
          <div className="col-md-6">
            <label className="form-label fw-semibold">Final Value (New)</label>
            <input
              type="number"
              step="any"
              value={finalVal}
              onChange={(e) => setFinalVal(e.target.value)}
              placeholder="e.g., 156"
              className="form-control form-control-lg"
            />
          </div>
        </div>
      ) : (
        <div className="row g-3">
          <div className="col-md-4">
            <label className="form-label fw-semibold">Starting Value</label>
            <input
              type="number"
              step="any"
              value={baseVal}
              onChange={(e) => setBaseVal(e.target.value)}
              className="form-control form-control-lg"
            />
          </div>
          <div className="col-md-4">
            <label className="form-label fw-semibold">Operation</label>
            <select
              value={directionMode}
              onChange={(e) => setDirectionMode(e.target.value as 'increase' | 'decrease')}
              className="form-select form-select-lg"
            >
              <option value="increase">Increase (+%)</option>
              <option value="decrease">Decrease (-%)</option>
            </select>
          </div>
          <div className="col-md-4">
            <label className="form-label fw-semibold">Percentage (%)</label>
            <input
              type="number"
              step="any"
              value={changePercent}
              onChange={(e) => setChangePercent(e.target.value)}
              className="form-control form-control-lg"
            />
          </div>
        </div>
      )}

      <div className="d-flex flex-wrap gap-2 mt-4">
        <button type="button" onClick={handleReset} className="btn btn-outline-secondary">
          <i className="bi bi-arrow-counterclockwise me-1" /> Reset
        </button>
        {(compareRes || applyRes) && !error && (
          <button
            type="button"
            onClick={() =>
              handleCopy(
                compareRes
                  ? `${formatNumber(compareRes.percentageChange, 2)}%`
                  : `${formatNumber(applyRes!.finalValue, 4)}`
              )
            }
            className="btn btn-outline-primary"
          >
            <i className={`bi ${copied ? 'bi-check2' : 'bi-clipboard'} me-1`} />
            {copied ? 'Copied!' : 'Copy Result'}
          </button>
        )}
      </div>

      {error && (
        <div className="alert alert-danger mt-4 mb-0">
          <i className="bi bi-exclamation-triangle-fill me-2" />
          {error}
        </div>
      )}

      {compareRes && !error && (
        <div className="mt-4">
          <div className="result-highlight-box p-4 mb-3">
            <div className="small text-uppercase fw-semibold text-body-secondary mb-1">
              {compareRes.direction === 'no-change'
                ? 'Percentage Change'
                : `Percentage ${compareRes.direction === 'decrease' ? 'Decrease' : 'Increase'}`}
            </div>
            <div
              className={`display-6 fw-bold result-number ${
                compareRes.direction === 'decrease'
                  ? 'text-danger'
                  : compareRes.direction === 'no-change'
                  ? 'text-primary'
                  : 'text-success'
              }`}
            >
              {compareRes.percentageChange > 0 ? '+' : ''}
              {formatNumber(compareRes.percentageChange, 2)}%
            </div>
            <div className="small text-body-secondary mt-1 result-number">
              Absolute difference: {compareRes.difference > 0 ? '+' : ''}
              {formatNumber(compareRes.difference, 4)}
            </div>
          </div>

          <div className="formula-box p-3 mb-3 small">
            <span className="text-body-secondary me-2">Formula:</span>
            <code>{compareRes.formula}</code>
          </div>

          <h6 className="fw-semibold mb-2">Step-by-Step Breakdown</h6>
          <ol className="mb-0 ps-3 text-body-secondary small d-flex flex-column gap-1 result-number">
            {compareRes.steps.map((s, i) => (
              <li key={i}>{s}</li>
            ))}
          </ol>
        </div>
      )}

      {applyRes && !error && (
        <div className="mt-4">
          <div className="result-highlight-box p-4 mb-3">
            <div className="small text-uppercase fw-semibold text-body-secondary mb-1">Final Adjusted Value</div>
            <div className="display-6 fw-bold text-primary result-number">
              {formatNumber(applyRes.finalValue, 4)}
            </div>
            <div className="small text-body-secondary mt-1 result-number">
              Change amount: {directionMode === 'increase' ? '+' : '−'}
              {formatNumber(applyRes.deltaAmount, 4)}
            </div>
          </div>

          <div className="formula-box p-3 mb-3 small">
            <span className="text-body-secondary me-2">Formula:</span>
            <code>{applyRes.formula}</code>
          </div>

          <h6 className="fw-semibold mb-2">Step-by-Step Breakdown</h6>
          <ol className="mb-0 ps-3 text-body-secondary small d-flex flex-column gap-1 result-number">
            {applyRes.steps.map((s, i) => (
              <li key={i}>{s}</li>
            ))}
          </ol>
        </div>
      )}
    </div>
  );
}