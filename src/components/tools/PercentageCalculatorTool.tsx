'use client';

import { useState } from 'react';
import {
  calcPercentOf,
  calcWhatPercent,
  calcWholeFromPercent,
  CalculationResult,
} from '@/lib/calculators';

function parseStrictNumber(raw: string): number | null {
  const trimmed = raw.trim();
  if (trimmed === '' || trimmed === '-' || trimmed === '.' || trimmed === '-.') {
    return null;
  }
  return Number(trimmed);
}

export default function PercentageCalculatorTool() {
  const [mode, setMode] = useState<'percentOf' | 'whatPercent' | 'wholeFrom'>('percentOf');
  const [valA, setValA] = useState<string>('25');
  const [valB, setValB] = useState<string>('480');
  const [copied, setCopied] = useState(false);

  let result: CalculationResult | null = null;
  let error = '';

  const numA = parseStrictNumber(valA);
  const numB = parseStrictNumber(valB);

  if (valA.trim() !== '' && Number.isNaN(numA)) {
    error = 'Please enter a valid number for the first field.';
  } else if (valB.trim() !== '' && Number.isNaN(numB)) {
    error = 'Please enter a valid number for the second field.';
  } else if (numA !== null && numB !== null) {
    try {
      if (mode === 'percentOf') result = calcPercentOf(numA, numB);
      else if (mode === 'whatPercent') result = calcWhatPercent(numA, numB);
      else result = calcWholeFromPercent(numA, numB);
    } catch (e: unknown) {
      error = e instanceof Error ? e.message : 'Invalid calculation input.';
    }
  }

  const handleReset = () => {
    setValA('');
    setValB('');
    setCopied(false);
  };

  const handleCopy = async () => {
    if (!result) return;
    try {
      await navigator.clipboard.writeText(result.formatted);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  };

  return (
    <div className="surface-card p-4 p-md-5">
      <div className="btn-group w-100 mb-4" role="group" aria-label="Percentage calculation mode">
        <button
          type="button"
          onClick={() => setMode('percentOf')}
          className={`btn ${mode === 'percentOf' ? 'btn-brand' : 'btn-outline-primary'}`}
        >
          What is X% of Y?
        </button>
        <button
          type="button"
          onClick={() => setMode('whatPercent')}
          className={`btn ${mode === 'whatPercent' ? 'btn-brand' : 'btn-outline-primary'}`}
        >
          X is what % of Y?
        </button>
        <button
          type="button"
          onClick={() => setMode('wholeFrom')}
          className={`btn ${mode === 'wholeFrom' ? 'btn-brand' : 'btn-outline-primary'}`}
        >
          X is Y% of what?
        </button>
      </div>

      <div className="row g-3 align-items-end">
        <div className="col-md-6">
          <label className="form-label fw-semibold">
            {mode === 'percentOf' && 'Percentage (X %)'}
            {mode === 'whatPercent' && 'Part Value (X)'}
            {mode === 'wholeFrom' && 'Known Part Value (X)'}
          </label>
          <input
            type="number"
            step="any"
            value={valA}
            onChange={(e) => setValA(e.target.value)}
            placeholder="e.g., 25"
            className="form-control form-control-lg"
          />
        </div>

        <div className="col-md-6">
          <label className="form-label fw-semibold">
            {mode === 'percentOf' && 'Base Number (Y)'}
            {mode === 'whatPercent' && 'Whole Value (Y)'}
            {mode === 'wholeFrom' && 'Percentage Share (Y %)'}
          </label>
          <input
            type="number"
            step="any"
            value={valB}
            onChange={(e) => setValB(e.target.value)}
            placeholder="e.g., 480"
            className="form-control form-control-lg"
          />
        </div>
      </div>

      <div className="d-flex flex-wrap gap-2 mt-4">
        <button type="button" onClick={handleReset} className="btn btn-outline-secondary">
          <i className="bi bi-arrow-counterclockwise me-1" /> Reset
        </button>
        {result && !error && (
          <button type="button" onClick={handleCopy} className="btn btn-outline-primary">
            <i className={`bi ${copied ? 'bi-check2' : 'bi-clipboard'} me-1`} />
            {copied ? 'Copied!' : 'Copy Result'}
          </button>
        )}
      </div>

      {error && (
        <div className="alert alert-danger mt-4 mb-0" role="alert">
          <i className="bi bi-exclamation-triangle-fill me-2" />
          {error}
        </div>
      )}

      {result && !error && (
        <div className="mt-4">
          <div className="result-highlight-box p-4 mb-3">
            <div className="small text-uppercase fw-semibold text-body-secondary mb-1">Calculated Answer</div>
            <div className="display-6 fw-bold text-primary result-number">{result.formatted}</div>
          </div>

          <div className="formula-box p-3 mb-3 small">
            <span className="text-body-secondary me-2">Formula:</span>
            <code>{result.formula}</code>
          </div>

          <div className="mt-3">
            <h6 className="fw-semibold mb-2">Step-by-Step Breakdown</h6>
            <ol className="mb-0 ps-3 text-body-secondary small d-flex flex-column gap-1 result-number">
              {result.steps.map((step, i) => (
                <li key={i}>{step}</li>
              ))}
            </ol>
          </div>
        </div>
      )}
    </div>
  );
}