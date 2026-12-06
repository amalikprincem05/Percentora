'use client';

import { useState } from 'react';
import { calcDiscount, formatNumber } from '@/lib/calculators';

function parseStrictNumber(raw: string, defaultOnEmpty?: number): number | null {
  const trimmed = raw.trim();
  if (trimmed === '') {
    return defaultOnEmpty !== undefined ? defaultOnEmpty : null;
  }
  if (trimmed === '-' || trimmed === '.' || trimmed === '-.') {
    return Number.NaN;
  }
  return Number(trimmed);
}

export default function DiscountCalculatorTool() {
  const [price, setPrice] = useState<string>('120');
  const [discount, setDiscount] = useState<string>('25');
  const [extraDiscount, setExtraDiscount] = useState<string>('10');
  const [tax, setTax] = useState<string>('0');
  const [copied, setCopied] = useState(false);

  let res = null;
  let error = '';

  const p = parseStrictNumber(price);
  const d1 = parseStrictNumber(discount, 0);
  const d2 = parseStrictNumber(extraDiscount, 0);
  const t = parseStrictNumber(tax, 0);

  if (price.trim() !== '' && Number.isNaN(p)) {
    error = 'Please enter a valid number for Original Price.';
  } else if (Number.isNaN(d1)) {
    error = 'Please enter a valid number for Primary Discount.';
  } else if (Number.isNaN(d2)) {
    error = 'Please enter a valid number for Extra Stacked Discount.';
  } else if (Number.isNaN(t)) {
    error = 'Please enter a valid number for Sales Tax.';
  } else if (p !== null && d1 !== null && d2 !== null && t !== null) {
    try {
      res = calcDiscount(p, d1, d2, t);
    } catch (e: unknown) {
      error = e instanceof Error ? e.message : 'Invalid discount inputs.';
    }
  }

  const handleReset = () => {
    setPrice('');
    setDiscount('');
    setExtraDiscount('0');
    setTax('0');
    setCopied(false);
  };

  const handleCopy = async () => {
    if (!res) return;
    try {
      await navigator.clipboard.writeText(
        `Final Price: $${formatNumber(res.finalPrice, 2)} | Total Savings: $${formatNumber(res.totalSavings, 2)}`
      );
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  };

  return (
    <div className="surface-card p-4 p-md-5">
      <div className="row g-3">
        <div className="col-md-6">
          <label className="form-label fw-semibold">Original Price ($)</label>
          <input
            type="number"
            min="0"
            step="any"
            value={price}
            onChange={(e) => setPrice(e.target.value)}
            placeholder="e.g., 120"
            className="form-control form-control-lg"
          />
        </div>
        <div className="col-md-6">
          <label className="form-label fw-semibold">Primary Discount (%)</label>
          <input
            type="number"
            min="0"
            max="100"
            step="any"
            value={discount}
            onChange={(e) => setDiscount(e.target.value)}
            placeholder="e.g., 25"
            className="form-control form-control-lg"
          />
        </div>
        <div className="col-md-6">
          <label className="form-label fw-semibold">Extra Stacked Discount (% Optional)</label>
          <input
            type="number"
            min="0"
            max="100"
            step="any"
            value={extraDiscount}
            onChange={(e) => setExtraDiscount(e.target.value)}
            placeholder="0"
            className="form-control"
          />
        </div>
        <div className="col-md-6">
          <label className="form-label fw-semibold">Sales Tax (% Optional)</label>
          <input
            type="number"
            min="0"
            max="100"
            step="any"
            value={tax}
            onChange={(e) => setTax(e.target.value)}
            placeholder="0"
            className="form-control"
          />
        </div>
      </div>

      <div className="d-flex flex-wrap gap-2 mt-4">
        <button type="button" onClick={handleReset} className="btn btn-outline-secondary">
          <i className="bi bi-arrow-counterclockwise me-1" /> Reset
        </button>
        {res && !error && (
          <button type="button" onClick={handleCopy} className="btn btn-outline-primary">
            <i className={`bi ${copied ? 'bi-check2' : 'bi-clipboard'} me-1`} />
            {copied ? 'Copied!' : 'Copy Summary'}
          </button>
        )}
      </div>

      {error && (
        <div className="alert alert-danger mt-4 mb-0">
          <i className="bi bi-exclamation-triangle-fill me-2" />
          {error}
        </div>
      )}

      {res && !error && (
        <div className="mt-4">
          <div className="row g-3 mb-3">
            <div className="col-sm-6">
              <div className="result-highlight-box p-4 h-100">
                <div className="small text-uppercase fw-semibold text-body-secondary mb-1">Final Price</div>
                <div className="display-6 fw-bold text-primary result-number">
                  ${formatNumber(res.finalPrice, 2)}
                </div>
                {res.taxAmount > 0 && (
                  <div className="small text-body-secondary mt-1 result-number">
                    Includes ${formatNumber(res.taxAmount, 2)} sales tax
                  </div>
                )}
              </div>
            </div>
            <div className="col-sm-6">
              <div className="result-highlight-box p-4 h-100" style={{ borderLeftColor: '#16a34a' }}>
                <div className="small text-uppercase fw-semibold text-body-secondary mb-1">You Save</div>
                <div className="display-6 fw-bold text-success result-number">
                  ${formatNumber(res.totalSavings, 2)}
                </div>
                <div className="small text-body-secondary mt-1">
                  Effective total discount: {formatNumber(res.effectiveDiscountPercent, 2)}%
                </div>
              </div>
            </div>
          </div>

          <div className="formula-box p-3 mb-3 small">
            <span className="text-body-secondary me-2">Formula:</span>
            <code>{res.formula}</code>
          </div>

          <h6 className="fw-semibold mb-2">Step-by-Step Breakdown</h6>
          <ol className="mb-0 ps-3 text-body-secondary small d-flex flex-column gap-1 result-number">
            {res.steps.map((s, i) => (
              <li key={i}>{s}</li>
            ))}
          </ol>
        </div>
      )}
    </div>
  );
}