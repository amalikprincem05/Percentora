export const MAX_SAFE_INPUT = 1e15; // 1 Quadrillion limit to prevent floating-point precision loss

export interface CalculationResult {
  value: number;
  formatted: string;
  formula: string;
  steps: string[];
}

function assertValidInput(
  value: number,
  label: string,
  options: { allowZero?: boolean; allowNegative?: boolean; max?: number } = {}
): void {
  const { allowZero = true, allowNegative = true, max = MAX_SAFE_INPUT } = options;

  if (typeof value !== 'number' || Number.isNaN(value) || !Number.isFinite(value)) {
    throw new Error(`Please enter a valid finite number for ${label}.`);
  }
  if (!allowZero && value === 0) {
    throw new Error(`${label} cannot be zero (division by zero is undefined).`);
  }
  if (!allowNegative && value < 0) {
    throw new Error(`${label} cannot be negative.`);
  }
  if (Math.abs(value) > max) {
    throw new Error(
      `${label} exceeds the maximum supported value (${max.toLocaleString('en-US')}).`
    );
  }
}

export function roundSmart(num: number, decimals = 4): number {
  if (!Number.isFinite(num) || Number.isNaN(num)) return 0;
  if (Math.abs(num) >= 1e15) return num; // Avoid integer overflow in Math.round(num * factor)
  const factor = Math.pow(10, decimals);
  return Math.round((num + Number.EPSILON) * factor) / factor;
}

export function formatNumber(num: number, decimals = 2): string {
  if (!Number.isFinite(num) || Number.isNaN(num)) return 'Out of range';
  if (num === 0) return '0';

  const abs = Math.abs(num);
  // Prevent ultra-long numbers from overflowing mobile UI cards
  if (abs >= 1e15 || (abs > 0 && abs < 1e-6)) {
    return num.toExponential(4).replace('e+', ' × 10^');
  }

  return new Intl.NumberFormat('en-US', {
    minimumFractionDigits: 0,
    maximumFractionDigits: decimals,
  }).format(num);
}

// 1. Percentage Calculator (3 modes)
export function calcPercentOf(percent: number, total: number): CalculationResult {
  assertValidInput(percent, 'Percentage');
  assertValidInput(total, 'Base Number');

  const raw = (percent / 100) * total;
  if (!Number.isFinite(raw)) {
    throw new Error('The calculated result is too large to display accurately.');
  }

  const value = roundSmart(raw, 4);
  const decimalFactor = formatNumber(roundSmart(percent / 100, 6), 6);

  return {
    value,
    formatted: `${formatNumber(value, 4)}`,
    formula: `Result = (Percentage ÷ 100) × Total Value`,
    steps: [
      `Convert ${formatNumber(percent, 4)}% to a decimal: ${formatNumber(percent, 4)} ÷ 100 = ${decimalFactor}`,
      `Multiply by the base number (${formatNumber(total, 4)}): ${decimalFactor} × ${formatNumber(total, 4)} = ${formatNumber(value, 4)}`,
    ],
  };
}

export function calcWhatPercent(part: number, whole: number): CalculationResult {
  assertValidInput(part, 'Part Value');
  assertValidInput(whole, 'Whole Value', { allowZero: false });

  const raw = (part / whole) * 100;
  if (!Number.isFinite(raw)) {
    throw new Error('The calculated percentage exceeds the supported numeric range.');
  }

  const value = roundSmart(raw, 4);
  const ratioDecimal = formatNumber(roundSmart(part / whole, 6), 6);

  return {
    value,
    formatted: `${formatNumber(value, 2)}%`,
    formula: `Percentage = (Part ÷ Whole) × 100`,
    steps: [
      `Divide the part (${formatNumber(part, 4)}) by the whole (${formatNumber(whole, 4)}): ${formatNumber(part, 4)} ÷ ${formatNumber(whole, 4)} = ${ratioDecimal}`,
      `Multiply by 100 to convert to a percentage: ${ratioDecimal} × 100 = ${formatNumber(value, 2)}%`,
    ],
  };
}

export function calcWholeFromPercent(part: number, percent: number): CalculationResult {
  assertValidInput(part, 'Part Value');
  assertValidInput(percent, 'Percentage', { allowZero: false });

  const raw = (part / percent) * 100;
  if (!Number.isFinite(raw)) {
    throw new Error('The calculated whole value exceeds the supported numeric range.');
  }

  const value = roundSmart(raw, 4);
  const perOnePercent = formatNumber(roundSmart(part / percent, 6), 6);

  return {
    value,
    formatted: `${formatNumber(value, 4)}`,
    formula: `Whole = (Part ÷ Percentage) × 100`,
    steps: [
      `Divide the known part (${formatNumber(part, 4)}) by the percentage (${formatNumber(percent, 4)}): ${formatNumber(part, 4)} ÷ ${formatNumber(percent, 4)} = ${perOnePercent}`,
      `Multiply by 100 to find 100% of the value: ${perOnePercent} × 100 = ${formatNumber(value, 4)}`,
    ],
  };
}

// 2. Percentage Increase & Decrease Calculator
export interface PercentageChangeResult {
  difference: number;
  percentageChange: number;
  direction: 'increase' | 'decrease' | 'no-change';
  formula: string;
  steps: string[];
}

export function calcPercentageChange(initialValue: number, finalValue: number): PercentageChangeResult {
  assertValidInput(initialValue, 'Initial Value', { allowZero: false });
  assertValidInput(finalValue, 'Final Value');

  const rawDiff = finalValue - initialValue;
  const rawChange = (rawDiff / Math.abs(initialValue)) * 100;

  if (!Number.isFinite(rawDiff) || !Number.isFinite(rawChange)) {
    throw new Error('The percentage change exceeds the supported numeric range.');
  }

  const difference = roundSmart(rawDiff, 4);
  const percentageChange = roundSmart(rawChange, 4);
  const direction = percentageChange > 0 ? 'increase' : percentageChange < 0 ? 'decrease' : 'no-change';

  return {
    difference,
    percentageChange,
    direction,
    formula: `Percentage Change = [(Final Value − Initial Value) ÷ |Initial Value|] × 100`,
    steps: [
      `Find the difference: ${formatNumber(finalValue, 4)} − ${formatNumber(initialValue, 4)} = ${formatNumber(difference, 4)}`,
      `Divide by the starting value (${formatNumber(Math.abs(initialValue), 4)}): ${formatNumber(difference, 4)} ÷ ${formatNumber(Math.abs(initialValue), 4)} = ${formatNumber(roundSmart(rawDiff / Math.abs(initialValue), 6), 6)}`,
      `Multiply by 100: ${formatNumber(Math.abs(percentageChange), 2)}% ${direction === 'no-change' ? 'change' : direction}`,
    ],
  };
}

export function calcApplyPercentageChange(
  baseValue: number,
  percent: number,
  mode: 'increase' | 'decrease'
): { finalValue: number; deltaAmount: number; formula: string; steps: string[] } {
  assertValidInput(baseValue, 'Original Value');
  assertValidInput(percent, 'Percentage');

  const deltaRaw = (percent / 100) * baseValue;
  const finalRaw = mode === 'increase' ? baseValue + deltaRaw : baseValue - deltaRaw;

  if (!Number.isFinite(deltaRaw) || !Number.isFinite(finalRaw)) {
    throw new Error('The resulting value exceeds the supported numeric range.');
  }

  const deltaAmount = roundSmart(deltaRaw, 4);
  const finalValue = roundSmart(finalRaw, 4);
  const sign = mode === 'increase' ? '+' : '−';

  return {
    finalValue,
    deltaAmount,
    formula: `New Value = Original Value ${sign} (Original Value × Percentage ÷ 100)`,
    steps: [
      `Calculate ${formatNumber(percent, 4)}% of ${formatNumber(baseValue, 4)}: ${formatNumber(baseValue, 4)} × (${formatNumber(percent, 4)} ÷ 100) = ${formatNumber(deltaAmount, 4)}`,
      `${mode === 'increase' ? 'Add' : 'Subtract'} the change ${mode === 'increase' ? 'to' : 'from'} the original value: ${formatNumber(baseValue, 4)} ${sign} ${formatNumber(deltaAmount, 4)} = ${formatNumber(finalValue, 4)}`,
    ],
  };
}

// 3. Discount Calculator (supports stacked extra discount & optional sales tax)
export interface DiscountResult {
  originalPrice: number;
  firstDiscountAmount: number;
  priceAfterFirstDiscount: number;
  extraDiscountAmount: number;
  subtotalAfterDiscounts: number;
  taxAmount: number;
  finalPrice: number;
  totalSavings: number;
  effectiveDiscountPercent: number;
  formula: string;
  steps: string[];
}

export function calcDiscount(
  originalPrice: number,
  discountPercent: number,
  extraDiscountPercent = 0,
  taxPercent = 0
): DiscountResult {
  assertValidInput(originalPrice, 'Original Price', { allowNegative: false });
  assertValidInput(discountPercent, 'Discount Percentage', { allowNegative: false, max: 100 });
  assertValidInput(extraDiscountPercent, 'Extra Discount', { allowNegative: false, max: 100 });
  assertValidInput(taxPercent, 'Sales Tax', { allowNegative: false, max: 1000 });

  const firstDiscountAmount = roundSmart((originalPrice * discountPercent) / 100, 2);
  const priceAfterFirstDiscount = roundSmart(Math.max(0, originalPrice - firstDiscountAmount), 2);

  const extraDiscountAmount = roundSmart((priceAfterFirstDiscount * extraDiscountPercent) / 100, 2);
  const subtotalAfterDiscounts = roundSmart(Math.max(0, priceAfterFirstDiscount - extraDiscountAmount), 2);

  const totalSavings = roundSmart(firstDiscountAmount + extraDiscountAmount, 2);
  const effectiveDiscountPercent = originalPrice > 0 ? roundSmart((totalSavings / originalPrice) * 100, 2) : 0;

  const taxAmount = roundSmart((subtotalAfterDiscounts * taxPercent) / 100, 2);
  const finalPrice = roundSmart(subtotalAfterDiscounts + taxAmount, 2);

  const steps: string[] = [
    `Primary discount (${formatNumber(discountPercent, 2)}%): $${formatNumber(originalPrice, 2)} × ${roundSmart(discountPercent / 100, 4)} = $${formatNumber(firstDiscountAmount, 2)} saved`,
    `Price after primary discount: $${formatNumber(originalPrice, 2)} − $${formatNumber(firstDiscountAmount, 2)} = $${formatNumber(priceAfterFirstDiscount, 2)}`,
  ];

  if (extraDiscountPercent > 0) {
    steps.push(
      `Additional ${formatNumber(extraDiscountPercent, 2)}% off reduced price: $${formatNumber(priceAfterFirstDiscount, 2)} × ${roundSmart(extraDiscountPercent / 100, 4)} = $${formatNumber(extraDiscountAmount, 2)} extra saved`,
      `Discounted subtotal: $${formatNumber(subtotalAfterDiscounts, 2)} (Effective total discount: ${formatNumber(effectiveDiscountPercent, 2)}%)`
    );
  }

  if (taxPercent > 0) {
    steps.push(
      `Sales tax (${formatNumber(taxPercent, 2)}% on $${formatNumber(subtotalAfterDiscounts, 2)}): +$${formatNumber(taxAmount, 2)}`,
      `Final checkout total: $${formatNumber(finalPrice, 2)}`
    );
  }

  return {
    originalPrice,
    firstDiscountAmount,
    priceAfterFirstDiscount,
    extraDiscountAmount,
    subtotalAfterDiscounts,
    taxAmount,
    finalPrice,
    totalSavings,
    effectiveDiscountPercent,
    formula: `Final Price = Original Price × (1 − d₁) × (1 − d₂) × (1 + tax)`,
    steps,
  };
}

// 4. Ratio Calculator (Simplify A:B & Solve Proportion A:B = C:D)
export function gcd(a: number, b: number): number {
  let x = Math.abs(Math.round(a));
  let y = Math.abs(Math.round(b));
  if (!Number.isSafeInteger(x) || !Number.isSafeInteger(y)) return 1;
  while (y !== 0) {
    const temp = y;
    y = x % y;
    x = temp;
  }
  return x || 1;
}

export interface RatioSimplifyResult {
  simplifiedA: number;
  simplifiedB: number;
  divisor: number;
  percentA: number;
  percentB: number;
  formula: string;
  steps: string[];
}

export function simplifyRatio(a: number, b: number): RatioSimplifyResult {
  assertValidInput(a, 'Ratio Value A', { allowZero: false, allowNegative: false, max: 1e11 });
  assertValidInput(b, 'Ratio Value B', { allowZero: false, allowNegative: false, max: 1e11 });

  // Handle decimals cleanly by scaling up to 4 decimal places safely within MAX_SAFE_INTEGER
  const scale = 10000;
  const intA = Math.round(a * scale);
  const intB = Math.round(b * scale);
  const common = gcd(intA, intB);

  const simplifiedA = roundSmart(intA / common, 4);
  const simplifiedB = roundSmart(intB / common, 4);
  const total = simplifiedA + simplifiedB;
  const percentA = total > 0 ? roundSmart((simplifiedA / total) * 100, 2) : 0;
  const percentB = total > 0 ? roundSmart((simplifiedB / total) * 100, 2) : 0;

  return {
    simplifiedA,
    simplifiedB,
    divisor: roundSmart(common / scale, 4),
    percentA,
    percentB,
    formula: `Simplified Ratio = (A ÷ GCD) : (B ÷ GCD)`,
    steps: [
      `Identify the ratio ${formatNumber(a, 4)} : ${formatNumber(b, 4)}`,
      `Reduce both terms to lowest whole terms: ${formatNumber(simplifiedA, 4)} : ${formatNumber(simplifiedB, 4)}`,
      `Total parts = ${formatNumber(simplifiedA, 4)} + ${formatNumber(simplifiedB, 4)} = ${formatNumber(total, 4)} (Part A is ${formatNumber(percentA, 2)}%, Part B is ${formatNumber(percentB, 2)}%)`,
    ],
  };
}

export function solveProportion(
  a: number | null,
  b: number | null,
  c: number | null,
  d: number | null
): { missingField: 'A' | 'B' | 'C' | 'D'; solvedValue: number; formula: string; steps: string[] } {
  const missing = [
    a === null ? 'A' : null,
    b === null ? 'B' : null,
    c === null ? 'C' : null,
    d === null ? 'D' : null,
  ].filter(Boolean) as ('A' | 'B' | 'C' | 'D')[];

  if (missing.length !== 1) {
    throw new Error('Please leave exactly ONE field empty so the calculator can solve for it.');
  }

  if (a !== null) assertValidInput(a, 'Value A');
  if (b !== null) assertValidInput(b, 'Value B');
  if (c !== null) assertValidInput(c, 'Value C');
  if (d !== null) assertValidInput(d, 'Value D');

  const target = missing[0];
  let rawSolved = 0;
  let formula = '';
  let steps: string[] = [];

  if (target === 'A') {
    if (d === 0) throw new Error('Value D cannot be zero (division by zero).');
    rawSolved = (b! * c!) / d!;
    if (!Number.isFinite(rawSolved)) throw new Error('Solved value exceeds supported numeric range.');
    const solvedValue = roundSmart(rawSolved, 4);
    formula = `A = (B × C) ÷ D`;
    steps = [
      `Set up the proportion: A / ${formatNumber(b!, 4)} = ${formatNumber(c!, 4)} / ${formatNumber(d!, 4)}`,
      `Cross-multiply: A = (${formatNumber(b!, 4)} × ${formatNumber(c!, 4)}) ÷ ${formatNumber(d!, 4)} = ${formatNumber(solvedValue, 4)}`,
    ];
    return { missingField: target, solvedValue, formula, steps };
  }

  if (target === 'B') {
    if (c === 0) throw new Error('Value C cannot be zero (division by zero).');
    rawSolved = (a! * d!) / c!;
    if (!Number.isFinite(rawSolved)) throw new Error('Solved value exceeds supported numeric range.');
    const solvedValue = roundSmart(rawSolved, 4);
    formula = `B = (A × D) ÷ C`;
    steps = [
      `Set up the proportion: ${formatNumber(a!, 4)} / B = ${formatNumber(c!, 4)} / ${formatNumber(d!, 4)}`,
      `Cross-multiply: B = (${formatNumber(a!, 4)} × ${formatNumber(d!, 4)}) ÷ ${formatNumber(c!, 4)} = ${formatNumber(solvedValue, 4)}`,
    ];
    return { missingField: target, solvedValue, formula, steps };
  }

  if (target === 'C') {
    if (b === 0) throw new Error('Value B cannot be zero (division by zero).');
    rawSolved = (a! * d!) / b!;
    if (!Number.isFinite(rawSolved)) throw new Error('Solved value exceeds supported numeric range.');
    const solvedValue = roundSmart(rawSolved, 4);
    formula = `C = (A × D) ÷ B`;
    steps = [
      `Set up the proportion: ${formatNumber(a!, 4)} / ${formatNumber(b!, 4)} = C / ${formatNumber(d!, 4)}`,
      `Cross-multiply: C = (${formatNumber(a!, 4)} × ${formatNumber(d!, 4)}) ÷ ${formatNumber(b!, 4)} = ${formatNumber(solvedValue, 4)}`,
    ];
    return { missingField: target, solvedValue, formula, steps };
  }

  if (a === 0) throw new Error('Value A cannot be zero (division by zero).');
  rawSolved = (b! * c!) / a!;
  if (!Number.isFinite(rawSolved)) throw new Error('Solved value exceeds supported numeric range.');
  const solvedValue = roundSmart(rawSolved, 4);
  formula = `D = (B × C) ÷ A`;
  steps = [
    `Set up the proportion: ${formatNumber(a!, 4)} / ${formatNumber(b!, 4)} = ${formatNumber(c!, 4)} / D`,
    `Cross-multiply: D = (${formatNumber(b!, 4)} × ${formatNumber(c!, 4)}) ÷ ${formatNumber(a!, 4)} = ${formatNumber(solvedValue, 4)}`,
  ];

  return { missingField: target, solvedValue, formula, steps };
}