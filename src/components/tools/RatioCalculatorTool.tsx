'use client';

import { useState } from 'react';
import {
  simplifyRatio,
  solveProportion,
  compareRatios,
  formatNumber,
  RatioSimplifyResult,
  ProportionResult,
  RatioCompareResult,
} from '@/lib/calculators';

export default function RatioCalculatorTool() {
  const [mode, setMode] = useState<'simplify' | 'proportion' | 'compare'>('simplify');

  const [aSimp, setASimp] = useState('1920');
  const [bSimp, setBSimp] = useState('1080');
  const [simpResult, setSimpResult] = useState<RatioSimplifyResult | null>(() => simplifyRatio(1920, 1080));

  const [propA, setPropA] = useState('16');
  const [propB, setPropB] = useState('9');
  const [propC, setPropC] = useState('1280');
  const [propD, setPropD] = useState('');
  const [propResult, setPropResult] = useState<ProportionResult | null>(() =>
    solveProportion(16, 9, 1280, null)
  );

  const [cmpA, setCmpA] = useState('3');
  const [cmpB, setCmpB] = useState('4');
  const [cmpC, setCmpC] = useState('5');
  const [cmpD, setCmpD] = useState('7');
  const [cmpResult, setCmpResult] = useState<RatioCompareResult | null>(() => compareRatios(3, 4, 5, 7));

  const [error, setError] = useState<string | null>(null);
  const [copied, setCopied] = useState(false);

  const handleCalculate = (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setCopied(false);

    try {
      if (mode === 'simplify') {
        const res = simplifyRatio(Number(aSimp), Number(bSimp));
        setSimpResult(res);
      } else if (mode === 'proportion') {
        const aVal = propA.trim() === '' ? null : Number(propA);
        const bVal = propB.trim() === '' ? null : Number(propB);
        const cVal = propC.trim() === '' ? null : Number(propC);
        const dVal = propD.trim() === '' ? null : Number(propD);
        const res = solveProportion(aVal, bVal, cVal, dVal);
        setPropResult(res);
      } else {
        const res = compareRatios(Number(cmpA), Number(cmpB), Number(cmpC), Number(cmpD));
        setCmpResult(res);
      }
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Invalid input.');
    }
  };

  const handleReset = () => {
    setError(null);
    setCopied(false);
    if (mode === 'simplify') {
      setASimp('');
      setBSimp('');
      setSimpResult(null);
    } else if (mode === 'proportion') {
      setPropA('');
      setPropB('');
      setPropC('');
      setPropD('');
      setPropResult(null);
    } else {
      setCmpA('');
      setCmpB('');
      setCmpC('');
      setCmpD('');
      setCmpResult(null);
    }
  };

  const handleCopy = () => {
    let text = '';
    if (mode === 'simplify' && simpResult) {
      text = `Simplified Ratio: ${simpResult.simplifiedA} : ${simpResult.simplifiedB}`;
    } else if (mode === 'proportion' && propResult) {
      text = `Missing Value (${propResult.solvedVariable}): ${formatNumber(propResult.solvedValue)}`;
    } else if (mode === 'compare' && cmpResult) {
      text = `${cmpA}:${cmpB} (${cmpResult.ratio1Decimal}) is ${cmpResult.relation} ${cmpC}:${cmpD} (${cmpResult.ratio2Decimal})`;
    }
    if (!text) return;
    navigator.clipboard.writeText(text);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="surface-card p-4 p-md-5">
      <div className="nav nav-pills nav-fill gap-2 p-1 rounded-3 mb-4" style={{ backgroundColor: 'var(--bg-subtle)' }}>
        <button
          type="button"
          className={`nav-link fw-medium small ${mode === 'simplify' ? 'active' : ''}`}
          onClick={() => { setMode('simplify'); setError(null); }}
        >
          Simplify Ratio
        </button>
        <button
          type="button"
          className={`nav-link fw-medium small ${mode === 'compare' ? 'active' : ''}`}
          onClick={() => { setMode('compare'); setError(null); }}
        >
          Compare Ratios
        </button>
        <button
          type="button"
          className={`nav-link fw-medium small ${mode === 'proportion' ? 'active' : ''}`}
          onClick={() => { setMode('proportion'); setError(null); }}
        >
          Solve Proportion
        </button>
      </div>

      <form onSubmit={handleCalculate}>
        {mode === 'simplify' ? (
          <div className="row g-3 align-items-end">
            <div className="col-sm-5">
              <label htmlFor="ratioA" className="form-label fw-medium small">Left Side (A)</label>
              <input id="ratioA" type="number" step="any" className="form-control form-control-lg" value={aSimp} onChange={(e) => setASimp(e.target.value)} required />
            </div>
            <div className="col-sm-2 text-center fw-bold fs-4 pb-2">:</div>
            <div className="col-sm-5">
              <label htmlFor="ratioB" className="form-label fw-medium small">Right Side (B)</label>
              <input id="ratioB" type="number" step="any" className="form-control form-control-lg" value={bSimp} onChange={(e) => setBSimp(e.target.value)} required />
            </div>
          </div>
        ) : mode === 'compare' ? (
          <div className="row g-2 align-items-end">
            <div className="col-5 col-sm-2">
              <label htmlFor="cmpA" className="form-label fw-medium small">A</label>
              <input id="cmpA" type="number" step="any" className="form-control form-control-lg" value={cmpA} onChange={(e) => setCmpA(e.target.value)} required />
            </div>
            <div className="col-2 col-sm-1 text-center fw-bold fs-5 pb-2">:</div>
            <div className="col-5 col-sm-2">
              <label htmlFor="cmpB" className="form-label fw-medium small">B</label>
              <input id="cmpB" type="number" step="any" className="form-control form-control-lg" value={cmpB} onChange={(e) => setCmpB(e.target.value)} required />
            </div>
            <div className="col-12 col-sm-2 text-center fw-bold text-primary py-1">vs</div>
            <div className="col-5 col-sm-2">
              <label htmlFor="cmpC" className="form-label fw-medium small">C</label>
              <input id="cmpC" type="number" step="any" className="form-control form-control-lg" value={cmpC} onChange={(e) => setCmpC(e.target.value)} required />
            </div>
            <div className="col-2 col-sm-1 text-center fw-bold fs-5 pb-2">:</div>
            <div className="col-5 col-sm-2">
              <label htmlFor="cmpD" className="form-label fw-medium small">D</label>
              <input id="cmpD" type="number" step="any" className="form-control form-control-lg" value={cmpD} onChange={(e) => setCmpD(e.target.value)} required />
            </div>
          </div>
        ) : (
          <div>
            <p className="small text-body-secondary mb-3">
              Enter any 3 values and leave 1 field empty to solve for the missing number in A : B = C : D.
            </p>
            <div className="row g-2 align-items-end">
              <div className="col-5 col-sm-2">
                <label htmlFor="propA" className="form-label fw-medium small">A</label>
                <input id="propA" type="number" step="any" className="form-control form-control-lg" value={propA} onChange={(e) => setPropA(e.target.value)} placeholder="?" />
              </div>
              <div className="col-2 col-sm-1 text-center fw-bold fs-5 pb-2">:</div>
              <div className="col-5 col-sm-2">
                <label htmlFor="propB" className="form-label fw-medium small">B</label>
                <input id="propB" type="number" step="any" className="form-control form-control-lg" value={propB} onChange={(e) => setPropB(e.target.value)} placeholder="?" />
              </div>
              <div className="col-12 col-sm-2 text-center fw-bold fs-5 py-1">=</div>
              <div className="col-5 col-sm-2">
                <label htmlFor="propC" className="form-label fw-medium small">C</label>
                <input id="propC" type="number" step="any" className="form-control form-control-lg" value={propC} onChange={(e) => setPropC(e.target.value)} placeholder="?" />
              </div>
              <div className="col-2 col-sm-1 text-center fw-bold fs-5 pb-2">:</div>
              <div className="col-5 col-sm-2">
                <label htmlFor="propD" className="form-label fw-medium small">D</label>
                <input id="propD" type="number" step="any" className="form-control form-control-lg" value={propD} onChange={(e) => setPropD(e.target.value)} placeholder="?" />
              </div>
            </div>
          </div>
        )}

        <div className="d-flex flex-wrap gap-2 mt-4">
          <button type="submit" className="btn btn-brand px-4 py-2">Calculate</button>
          <button type="button" onClick={handleReset} className="btn btn-outline-secondary px-4 py-2">Reset</button>
          <button type="button" onClick={handleCopy} className="btn btn-outline-primary ms-auto px-3 py-2">
            <i className={`bi ${copied ? 'bi-check2' : 'bi-clipboard'} me-1`} />
            {copied ? 'Copied' : 'Copy Result'}
          </button>
        </div>
      </form>

      {error && <div className="alert alert-danger mt-4 mb-0" role="alert">{error}</div>}

      {mode === 'simplify' && simpResult && !error && (
        <div className="mt-4 pt-3 border-top">
          <div className="result-highlight-box p-4 mb-3">
            <div className="small text-body-secondary text-uppercase fw-semibold mb-1">Simplified Ratio</div>
            <div className="display-6 fw-bold text-primary result-number">
              {formatNumber(simpResult.simplifiedA, 4)} : {formatNumber(simpResult.simplifiedB, 4)}
            </div>
            <div className="small text-body-secondary mt-2">
              Unit Ratio: <strong>{simpResult.unitRatio}</strong> | Decimal Value: <strong>{simpResult.decimalValue}</strong>
            </div>
          </div>
          <div className="formula-box p-3 mb-3 small">
            <strong>Formula:</strong> {simpResult.formula}
          </div>
          <h6 className="fw-semibold small text-uppercase text-body-secondary">Step-by-Step Explanation</h6>
          <ol className="small mb-0 ps-3">
            {simpResult.steps.map((step, idx) => <li key={idx} className="mb-1">{step}</li>)}
          </ol>
        </div>
      )}

      {mode === 'compare' && cmpResult && !error && (
        <div className="mt-4 pt-3 border-top">
          <div className="result-highlight-box p-4 mb-3">
            <div className="small text-body-secondary text-uppercase fw-semibold mb-1">Comparison Result</div>
            <div className="h3 fw-bold text-primary result-number mb-1">
              {cmpA} : {cmpB}{' '}
              {cmpResult.relation === 'equal'
                ? 'is equal to'
                : cmpResult.relation === 'greater'
                ? 'is greater than'
                : 'is less than'}{' '}
              {cmpC} : {cmpD}
            </div>
            <div className="small text-body-secondary">
              Decimal equivalents: <strong>{cmpResult.ratio1Decimal}</strong> vs <strong>{cmpResult.ratio2Decimal}</strong>
            </div>
          </div>
          <div className="formula-box p-3 mb-3 small">
            <strong>Formula:</strong> {cmpResult.formula}
          </div>
          <h6 className="fw-semibold small text-uppercase text-body-secondary">Step-by-Step Explanation</h6>
          <ol className="small mb-0 ps-3">
            {cmpResult.steps.map((step, idx) => <li key={idx} className="mb-1">{step}</li>)}
          </ol>
        </div>
      )}

      {mode === 'proportion' && propResult && !error && (
        <div className="mt-4 pt-3 border-top">
          <div className="result-highlight-box p-4 mb-3">
            <div className="small text-body-secondary text-uppercase fw-semibold mb-1">
              Solved Missing Value ({propResult.solvedVariable})
            </div>
            <div className="display-6 fw-bold text-primary result-number">
              {propResult.solvedVariable} = {formatNumber(propResult.solvedValue, 4)}
            </div>
          </div>
          <div className="formula-box p-3 mb-3 small">
            <strong>Formula:</strong> {propResult.formula}
          </div>
          <h6 className="fw-semibold small text-uppercase text-body-secondary">Step-by-Step Explanation</h6>
          <ol className="small mb-0 ps-3">
            {propResult.steps.map((step, idx) => <li key={idx} className="mb-1">{step}</li>)}
          </ol>
        </div>
      )}
    </div>
  );
}
