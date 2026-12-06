'use client';

import { useState } from 'react';
import { simplifyRatio, solveProportion, formatNumber } from '@/lib/calculators';

function parseStrictNumber(raw: string): number | null {
  const trimmed = raw.trim();
  if (trimmed === '' || trimmed === '-' || trimmed === '.' || trimmed === '-.') {
    return null;
  }
  const num = Number(trimmed);
  return num;
}

export default function RatioCalculatorTool() {
  const [mode, setMode] = useState<'simplify' | 'proportion'>('simplify');

  // Simplify state
  const [ratioA, setRatioA] = useState<string>('1920');
  const [ratioB, setRatioB] = useState<string>('1080');

  // Proportion state (A : B = C : D)
  const [propA, setPropA] = useState<string>('16');
  const [propB, setPropB] = useState<string>('9');
  const [propC, setPropC] = useState<string>('1280');
  const [propD, setPropD] = useState<string>('');
  const [copied, setCopied] = useState(false);

  let simplifyRes = null;
  let proportionRes = null;
  let error = '';

  if (mode === 'simplify') {
    const a = parseStrictNumber(ratioA);
    const b = parseStrictNumber(ratioB);

    if (ratioA.trim() !== '' && Number.isNaN(a)) {
      error = 'Please enter a valid number for Value A.';
    } else if (ratioB.trim() !== '' && Number.isNaN(b)) {
      error = 'Please enter a valid number for Value B.';
    } else if (a !== null && b !== null) {
      try {
        simplifyRes = simplifyRatio(a, b);
      } catch (e: unknown) {
        error = e instanceof Error ? e.message : 'Invalid ratio input.';
      }
    }
  } else {
    const a = parseStrictNumber(propA);
    const b = parseStrictNumber(propB);
    const c = parseStrictNumber(propC);
    const d = parseStrictNumber(propD);

    const invalidEntry = [
      { raw: propA, val: a, label: 'A' },
      { raw: propB, val: b, label: 'B' },
      { raw: propC, val: c, label: 'C' },
      { raw: propD, val: d, label: 'D' },
    ].find((item) => item.raw.trim() !== '' && Number.isNaN(item.val));

    if (invalidEntry) {
      error = `Please enter a valid number for field ${invalidEntry.label}.`;
    } else {
      const filledCount = [a, b, c, d].filter((v) => v !== null).length;
      if (filledCount >= 3) {
        try {
          proportionRes = solveProportion(a, b, c, d);
        } catch (e: unknown) {
          error = e instanceof Error ? e.message : 'Invalid proportion input.';
        }
      }
    }
  }

  const handleReset = () => {
    setRatioA('');
    setRatioB('');
    setPropA('');
    setPropB('');
    setPropC('');
    setPropD('');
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
          onClick={() => setMode('simplify')}
          className={`btn ${mode === 'simplify' ? 'btn-brand' : 'btn-outline-primary'}`}
        >
          Simplify Ratio (A : B)
        </button>
        <button
          type="button"
          onClick={() => setMode('proportion')}
          className={`btn ${mode === 'proportion' ? 'btn-brand' : 'btn-outline-primary'}`}
        >
          Solve Proportion (A : B = C : D)
        </button>
      </div>

      {mode === 'simplify' ? (
        <div className="row g-3 align-items-center">
          <div className="col-5">
            <label className="form-label fw-semibold">Value A</label>
            <input
              type="number"
              step="any"
              value={ratioA}
              onChange={(e) => setRatioA(e.target.value)}
              placeholder="e.g., 1920"
              className="form-control form-control-lg"
            />
          </div>
          <div className="col-2 text-center fs-3 fw-bold pt-4">:</div>
          <div className="col-5">
            <label className="form-label fw-semibold">Value B</label>
            <input
              type="number"
              step="any"
              value={ratioB}
              onChange={(e) => setRatioB(e.target.value)}
              placeholder="e.g., 1080"
              className="form-control form-control-lg"
            />
          </div>
        </div>
      ) : (
        <div>
          <p className="small text-body-secondary mb-3">
            Enter any three numbers and leave one field blank to solve for the missing proportion value.
          </p>
          <div className="row g-2 align-items-center">
            <div className="col-6 col-md-2">
              <label className="form-label small fw-semibold">A</label>
              <input
                type="number"
                step="any"
                value={propA}
                onChange={(e) => setPropA(e.target.value)}
                placeholder="A"
                className="form-control"
              />
            </div>
            <div className="col-auto d-none d-md-block pt-4 fw-bold">:</div>
            <div className="col-6 col-md-2">
              <label className="form-label small fw-semibold">B</label>
              <input
                type="number"
                step="any"
                value={propB}
                onChange={(e) => setPropB(e.target.value)}
                placeholder="B"
                className="form-control"
              />
            </div>
            <div className="col-12 col-md-1 text-center pt-md-4 fw-bold">=</div>
            <div className="col-6 col-md-2">
              <label className="form-label small fw-semibold">C</label>
              <input
                type="number"
                step="any"
                value={propC}
                onChange={(e) => setPropC(e.target.value)}
                placeholder="C"
                className="form-control"
              />
            </div>
            <div className="col-auto d-none d-md-block pt-4 fw-bold">:</div>
            <div className="col-6 col-md-3">
              <label className="form-label small fw-semibold">D (Leave 1 blank)</label>
              <input
                type="number"
                step="any"
                value={propD}
                onChange={(e) => setPropD(e.target.value)}
                placeholder="?"
                className="form-control"
              />
            </div>
          </div>
        </div>
      )}

      <div className="d-flex flex-wrap gap-2 mt-4">
        <button type="button" onClick={handleReset} className="btn btn-outline-secondary">
          <i className="bi bi-arrow-counterclockwise me-1" /> Reset
        </button>
        {(simplifyRes || proportionRes) && !error && (
          <button
            type="button"
            onClick={() =>
              handleCopy(
                simplifyRes
                  ? `${formatNumber(simplifyRes.simplifiedA, 4)} : ${formatNumber(simplifyRes.simplifiedB, 4)}`
                  : `${proportionRes!.missingField} = ${formatNumber(proportionRes!.solvedValue, 4)}`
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

      {simplifyRes && !error && (
        <div className="mt-4">
          <div className="result-highlight-box p-4 mb-3">
            <div className="small text-uppercase fw-semibold text-body-secondary mb-1">Simplified Ratio</div>
            <div className="display-6 fw-bold text-primary result-number">
              {formatNumber(simplifyRes.simplifiedA, 4)} : {formatNumber(simplifyRes.simplifiedB, 4)}
            </div>
            <div className="small text-body-secondary mt-1">
              Percentage split: {formatNumber(simplifyRes.percentA, 2)}% vs {formatNumber(simplifyRes.percentB, 2)}%
            </div>
          </div>

          <div className="formula-box p-3 mb-3 small">
            <span className="text-body-secondary me-2">Formula:</span>
            <code>{simplifyRes.formula}</code>
          </div>

          <h6 className="fw-semibold mb-2">Step-by-Step Breakdown</h6>
          <ol className="mb-0 ps-3 text-body-secondary small d-flex flex-column gap-1 result-number">
            {simplifyRes.steps.map((s, i) => (
              <li key={i}>{s}</li>
            ))}
          </ol>
        </div>
      )}

      {proportionRes && !error && (
        <div className="mt-4">
          <div className="result-highlight-box p-4 mb-3">
            <div className="small text-uppercase fw-semibold text-body-secondary mb-1">
              Solved Missing Value ({proportionRes.missingField})
            </div>
            <div className="display-6 fw-bold text-primary result-number">
              {proportionRes.missingField} = {formatNumber(proportionRes.solvedValue, 4)}
            </div>
          </div>

          <div className="formula-box p-3 mb-3 small">
            <span className="text-body-secondary me-2">Formula:</span>
            <code>{proportionRes.formula}</code>
          </div>

          <h6 className="fw-semibold mb-2">Step-by-Step Breakdown</h6>
          <ol className="mb-0 ps-3 text-body-secondary small d-flex flex-column gap-1 result-number">
            {proportionRes.steps.map((s, i) => (
              <li key={i}>{s}</li>
            ))}
          </ol>
        </div>
      )}
    </div>
  );
}