export interface CalculationResult {
  value: number;
  formatted: string;
  formula: string;
  steps: string[];
}

export function roundSmart(num: number, decimals = 4): number {
  if (!Number.isFinite(num)) return 0;
  const factor = Math.pow(10, decimals);
  return Math.round((num + Number.EPSILON) * factor) / factor;
}

export function formatNumber(num: number, decimals = 2): string {
  return new Intl.NumberFormat('en-US', {
    minimumFractionDigits: 0,
    maximumFractionDigits: decimals,
  }).format(num);
}

// 1. Percentage Calculator (3 modes)
export function calcPercentOf(percent: number, total: number): CalculationResult {
  const raw = (percent / 100) * total;
  const value = roundSmart(raw, 4);
  return {
    value,
    formatted: `${formatNumber(value, 4)}`,
    formula: `Result = (Percentage ÷ 100) × Total Value`,
    steps: [
      `Convert ${percent}% to a decimal: ${percent} ÷ 100 = ${roundSmart(percent / 100, 6)}`,
      `Multiply by the base number (${formatNumber(total, 4)}): ${roundSmart(percent / 100, 6)} × ${formatNumber(total, 4)} = ${formatNumber(value, 4)}`,
    ],
  };
}

export function calcWhatPercent(part: number, whole: number): CalculationResult {
  if (whole === 0) {
    throw new Error('The whole (denominator) value cannot be zero.');
  }
  const raw = (part / whole) * 100;
  const value = roundSmart(raw, 4);
  return {
    value,
    formatted: `${formatNumber(value, 2)}%`,
    formula: `Percentage = (Part ÷ Whole) × 100`,
    steps: [
      `Divide the part (${formatNumber(part, 4)}) by the whole (${formatNumber(whole, 4)}): ${part} ÷ ${whole} = ${roundSmart(part / whole, 6)}`,
      `Multiply by 100 to convert to a percentage: ${roundSmart(part / whole, 6)} × 100 = ${formatNumber(value, 2)}%`,
    ],
  };
}

export function calcWholeFromPercent(part: number, percent: number): CalculationResult {
  if (percent === 0) {
    throw new Error('Percentage cannot be zero when solving for the whole value.');
  }
  const raw = (part / percent) * 100;
  const value = roundSmart(raw, 4);
  return {
    value,
    formatted: `${formatNumber(value, 4)}`,
    formula: `Whole = (Part ÷ Percentage) × 100`,
    steps: [
      `Divide the known part (${formatNumber(part, 4)}) by the percentage (${percent}): ${part} ÷ ${percent} = ${roundSmart(part / percent, 6)}`,
      `Multiply by 100 to find 100% of the value: ${roundSmart(part / percent, 6)} × 100 = ${formatNumber(value, 4)}`,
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
  if (initialValue === 0) {
    throw new Error('Initial value cannot be zero because percentage change divides by the starting value.');
  }
  const difference = roundSmart(finalValue - initialValue, 4);
  const rawChange = ((finalValue - initialValue) / Math.abs(initialValue)) * 100;
  const percentageChange = roundSmart(rawChange, 4);
  const direction = percentageChange > 0 ? 'increase' : percentageChange < 0 ? 'decrease' : 'no-change';

  return {
    difference,
    percentageChange,
    direction,
    formula: `Percentage Change = [(Final Value − Initial Value) ÷ |Initial Value|] × 100`,
    steps: [
      `Find the absolute difference: ${formatNumber(finalValue, 4)} − ${formatNumber(initialValue, 4)} = ${formatNumber(difference, 4)}`,
      `Divide by the starting value (${formatNumber(Math.abs(initialValue), 4)}): ${formatNumber(difference, 4)} ÷ ${formatNumber(Math.abs(initialValue), 4)} = ${roundSmart(difference / Math.abs(initialValue), 6)}`,
      `Multiply by 100: ${formatNumber(Math.abs(percentageChange), 2)}% ${direction === 'no-change' ? 'change' : direction}`,
    ],
  };
}

export function calcApplyPercentageChange(
  baseValue: number,
  percent: number,
  mode: 'increase' | 'decrease'
): { finalValue: number; deltaAmount: number; formula: string; steps: string[] } {
  const deltaRaw = (percent / 100) * baseValue;
  const deltaAmount = roundSmart(deltaRaw, 4);
  const finalValue = roundSmart(mode === 'increase' ? baseValue + deltaAmount : baseValue - deltaAmount, 4);
  const sign = mode === 'increase' ? '+' : '−';

  return {
    finalValue,
    deltaAmount,
    formula: `New Value = Original Value ${sign} (Original Value × Percentage ÷ 100)`,
    steps: [
      `Calculate ${percent}% of ${formatNumber(baseValue, 4)}: ${formatNumber(baseValue, 4)} × (${percent} ÷ 100) = ${formatNumber(deltaAmount, 4)}`,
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
  if (originalPrice < 0) throw new Error('Original price cannot be negative.');
  if (discountPercent < 0 || discountPercent > 100) throw new Error('Discount percentage must be between 0 and 100.');
  if (extraDiscountPercent < 0 || extraDiscountPercent > 100) throw new Error('Extra discount must be between 0 and 100.');
  if (taxPercent < 0 || taxPercent > 100) throw new Error('Sales tax must be between 0 and 100.');

  const firstDiscountAmount = roundSmart((originalPrice * discountPercent) / 100, 2);
  const priceAfterFirstDiscount = roundSmart(originalPrice - firstDiscountAmount, 2);

  const extraDiscountAmount = roundSmart((priceAfterFirstDiscount * extraDiscountPercent) / 100, 2);
  const subtotalAfterDiscounts = roundSmart(priceAfterFirstDiscount - extraDiscountAmount, 2);

  const totalSavings = roundSmart(firstDiscountAmount + extraDiscountAmount, 2);
  const effectiveDiscountPercent = originalPrice > 0 ? roundSmart((totalSavings / originalPrice) * 100, 2) : 0;

  const taxAmount = roundSmart((subtotalAfterDiscounts * taxPercent) / 100, 2);
  const finalPrice = roundSmart(subtotalAfterDiscounts + taxAmount, 2);

  const steps: string[] = [
    `Primary discount (${discountPercent}%): $${formatNumber(originalPrice, 2)} × ${discountPercent / 100} = $${formatNumber(firstDiscountAmount, 2)} saved`,
    `Price after primary discount: $${formatNumber(originalPrice, 2)} − $${formatNumber(firstDiscountAmount, 2)} = $${formatNumber(priceAfterFirstDiscount, 2)}`,
  ];

  if (extraDiscountPercent > 0) {
    steps.push(
      `Additional ${extraDiscountPercent}% off reduced price: $${formatNumber(priceAfterFirstDiscount, 2)} × ${extraDiscountPercent / 100} = $${formatNumber(extraDiscountAmount, 2)} extra saved`,
      `Discounted subtotal: $${formatNumber(subtotalAfterDiscounts, 2)} (Effective total discount: ${effectiveDiscountPercent}%)`
    );
  }

  if (taxPercent > 0) {
    steps.push(
      `Sales tax (${taxPercent}% on $${formatNumber(subtotalAfterDiscounts, 2)}): +$${formatNumber(taxAmount, 2)}`,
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
  if (a <= 0 || b <= 0) {
    throw new Error('Both ratio values must be greater than zero.');
  }
  // Handle decimals cleanly by scaling up to 4 decimal places
  const scale = 10000;
  const intA = Math.round(a * scale);
  const intB = Math.round(b * scale);
  const common = gcd(intA, intB);

  const simplifiedA = roundSmart(intA / common, 4);
  const simplifiedB = roundSmart(intB / common, 4);
  const total = simplifiedA + simplifiedB;
  const percentA = roundSmart((simplifiedA / total) * 100, 2);
  const percentB = roundSmart((simplifiedB / total) * 100, 2);

  return {
    simplifiedA,
    simplifiedB,
    divisor: roundSmart(common / scale, 4),
    percentA,
    percentB,
    formula: `Simplified Ratio = (A ÷ GCD) : (B ÷ GCD)`,
    steps: [
      `Identify the ratio ${a} : ${b}`,
      `Divide both terms by their greatest common factor to reduce to lowest whole terms: ${simplifiedA} : ${simplifiedB}`,
      `Total parts = ${simplifiedA} + ${simplifiedB} = ${total} (Part A is ${percentA}%, Part B is ${percentB}%)`,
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

  const target = missing[0];
  let solvedValue = 0;
  let formula = '';
  let steps: string[] = [];

  if (target === 'A') {
    if (d === 0) throw new Error('Value D cannot be zero.');
    solvedValue = roundSmart((b! * c!) / d!, 4);
    formula = `A = (B × C) ÷ D`;
    steps = [
      `Set up the proportion: A / ${b} = ${c} / ${d}`,
      `Cross-multiply: A = (${b} × ${c}) ÷ ${d} = ${formatNumber(solvedValue, 4)}`,
    ];
  } else if (target === 'B') {
    if (c === 0) throw new Error('Value C cannot be zero.');
    solvedValue = roundSmart((a! * d!) / c!, 4);
    formula = `B = (A × D) ÷ C`;
    steps = [
      `Set up the proportion: ${a} / B = ${c} / ${d}`,
      `Cross-multiply: B = (${a} × ${d}) ÷ ${c} = ${formatNumber(solvedValue, 4)}`,
    ];
  } else if (target === 'C') {
    if (b === 0) throw new Error('Value B cannot be zero.');
    solvedValue = roundSmart((a! * d!) / b!, 4);
    formula = `C = (A × D) ÷ B`;
    steps = [
      `Set up the proportion: ${a} / ${b} = C / ${d}`,
      `Cross-multiply: C = (${a} × ${d}) ÷ ${b} = ${formatNumber(solvedValue, 4)}`,
    ];
  } else {
    if (a === 0) throw new Error('Value A cannot be zero.');
    solvedValue = roundSmart((b! * c!) / a!, 4);
    formula = `D = (B × C) ÷ A`;
    steps = [
      `Set up the proportion: ${a} / ${b} = ${c} / D`,
      `Cross-multiply: D = (${b} × ${c}) ÷ ${a} = ${formatNumber(solvedValue, 4)}`,
    ];
  }

  return { missingField: target, solvedValue, formula, steps };
}
