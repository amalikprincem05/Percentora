export const MAX_SAFE_INPUT = 1e15; // 1 Quadrillion limit to avoid JS floating-point precision loss

export type SafeCalcResult =
  | { ok: true; value: number; formatted: string; warning?: string }
  | { ok: false; error: string };

/**
 * Validates numeric inputs and prevents Infinity, NaN, and extreme precision overflow
 */
export function validateNumbers(
  inputs: { label: string; value: string; allowZero?: boolean; allowNegative?: boolean; max?: number }[]
): { ok: true; values: number[] } | { ok: false; error: string } {
  const parsed: number[] = [];

  for (const item of inputs) {
    const trimmed = item.value.trim();
    if (trimmed === '' || trimmed === '-' || trimmed === '.') {
      return { ok: false, error: `Please enter a valid number for ${item.label}.` };
    }

    const num = Number(trimmed);

    if (!Number.isFinite(num) || Number.isNaN(num)) {
      return { ok: false, error: `${item.label} exceeds the maximum supported numeric range.` };
    }

    if (item.allowZero === false && num === 0) {
      return { ok: false, error: `${item.label} cannot be zero (division by zero is undefined).` };
    }

    if (item.allowNegative === false && num < 0) {
      return { ok: false, error: `${item.label} cannot be negative.` };
    }

    const limit = item.max ?? MAX_SAFE_INPUT;
    if (Math.abs(num) > limit) {
      return {
        ok: false,
        error: `${item.label} is too large. Please enter a value up to ${limit.toLocaleString('en-US')}.`,
      };
    }

    parsed.push(num);
  }

  return { ok: true, values: parsed };
}

/**
 * Formats large or tiny numbers cleanly without overflowing the UI
 */
export function formatSmartNumber(value: number, maxDecimals = 4): string {
  if (!Number.isFinite(value)) return 'Out of range';
  if (value === 0) return '0';

  const abs = Math.abs(value);

  // Switch to clean scientific notation if result exceeds 15 digits
  if (abs >= 1e15 || (abs > 0 && abs < 1e-6)) {
    return value.toExponential(4).replace('e+', ' × 10^');
  }

  return value.toLocaleString('en-US', {
    maximumFractionDigits: maxDecimals,
  });
}