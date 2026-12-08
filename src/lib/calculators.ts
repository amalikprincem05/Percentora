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

export interface RatioCompareResult {
  ratio1Decimal: number;
  ratio2Decimal: number;
  relation: 'equal' | 'greater' | 'less';
  formula: string;
  steps: string[];
}

export function compareRatios(a: number, b: number, c: number, d: number): RatioCompareResult {
  assertValidInput(a, 'First Ratio A');
  assertValidInput(b, 'First Ratio B', { allowZero: false });
  assertValidInput(c, 'Second Ratio C');
  assertValidInput(d, 'Second Ratio D', { allowZero: false });

  const r1 = roundSmart(a / b, 6);
  const r2 = roundSmart(c / d, 6);
  const cross1 = roundSmart(a * d, 4);
  const cross2 = roundSmart(b * c, 4);
  const relation = Math.abs(cross1 - cross2) < 1e-9 ? 'equal' : cross1 > cross2 ? 'greater' : 'less';

  return {
    ratio1Decimal: r1,
    ratio2Decimal: r2,
    relation,
    formula: 'Compare A/B and C/D using cross products (A x D) vs (B x C)',
    steps: [
      `Convert ${formatNumber(a, 4)} : ${formatNumber(b, 4)} to decimal: ${formatNumber(a, 4)} / ${formatNumber(b, 4)} = ${formatNumber(r1, 4)}`,
      `Convert ${formatNumber(c, 4)} : ${formatNumber(d, 4)} to decimal: ${formatNumber(c, 4)} / ${formatNumber(d, 4)} = ${formatNumber(r2, 4)}`,
      `Cross-multiply: (${formatNumber(a, 4)} x ${formatNumber(d, 4)} = ${formatNumber(cross1, 4)}) vs (${formatNumber(b, 4)} x ${formatNumber(c, 4)} = ${formatNumber(cross2, 4)})`,
    ],
  };
}

function parseISODateUTC(dateStr: string, label: string): Date {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(dateStr)) {
    throw new Error(`Please select a valid date for ${label}.`);
  }
  const [y, m, d] = dateStr.split('-').map(Number);
  const dt = new Date(Date.UTC(y, m - 1, d));
  if (dt.getUTCFullYear() !== y || dt.getUTCMonth() !== m - 1 || dt.getUTCDate() !== d) {
    throw new Error(`${label} is not a valid calendar date.`);
  }
  return dt;
}

function diffYMD(start: Date, end: Date): { years: number; months: number; days: number } {
  let years = end.getUTCFullYear() - start.getUTCFullYear();
  let months = end.getUTCMonth() - start.getUTCMonth();
  let days = end.getUTCDate() - start.getUTCDate();

  if (days < 0) {
    months -= 1;
    const prevMonthLastDay = new Date(Date.UTC(end.getUTCFullYear(), end.getUTCMonth(), 0)).getUTCDate();
    days += prevMonthLastDay;
  }
  if (months < 0) {
    years -= 1;
    months += 12;
  }
  return { years, months, days };
}

export interface AgeResult {
  years: number;
  months: number;
  days: number;
  totalDays: number;
  totalWeeks: number;
  totalHours: number;
  nextBirthdayDate: string;
  daysUntilNextBirthday: number;
  formula: string;
  steps: string[];
}

export function calcAge(dobStr: string, asOfStr: string): AgeResult {
  const dob = parseISODateUTC(dobStr, 'Date of Birth');
  const asOf = parseISODateUTC(asOfStr, 'Target Date');

  if (asOf.getTime() < dob.getTime()) {
    throw new Error('Target date cannot be earlier than the Date of Birth.');
  }

  const { years, months, days } = diffYMD(dob, asOf);
  const msPerDay = 86_400_000;
  const totalDays = Math.floor((asOf.getTime() - dob.getTime()) / msPerDay);
  const totalWeeks = roundSmart(totalDays / 7, 2);
  const totalHours = totalDays * 24;

  const birthMonth = dob.getUTCMonth();
  const birthDay = dob.getUTCDate();
  let nextYear = asOf.getUTCFullYear();

  const makeBirthday = (yr: number) => {
    if (birthMonth === 1 && birthDay === 29) {
      const isLeap = (yr % 4 === 0 && yr % 100 !== 0) || yr % 400 === 0;
      return new Date(Date.UTC(yr, 1, isLeap ? 29 : 28));
    }
    return new Date(Date.UTC(yr, birthMonth, birthDay));
  };

  let nextBday = makeBirthday(nextYear);
  if (nextBday.getTime() <= asOf.getTime()) {
    nextYear += 1;
    nextBday = makeBirthday(nextYear);
  }

  const daysUntilNextBirthday = Math.round((nextBday.getTime() - asOf.getTime()) / msPerDay);
  const nextBirthdayDate = nextBday.toISOString().slice(0, 10);

  return {
    years,
    months,
    days,
    totalDays,
    totalWeeks,
    totalHours,
    nextBirthdayDate,
    daysUntilNextBirthday,
    formula: 'Exact Age = (Target Year, Month, Day) - (Birth Year, Month, Day)',
    steps: [
      `Birth date: ${dobStr} | Reference date: ${asOfStr}`,
      `Calendar breakdown: ${years} years, ${months} months, and ${days} days`,
      `Total elapsed days: ${totalDays.toLocaleString('en-US')} days (${formatNumber(totalWeeks, 1)} weeks)`,
      `Next birthday occurs on ${nextBirthdayDate} (${daysUntilNextBirthday} days remaining)`,
    ],
  };
}

export interface AgeDifferenceResult {
  years: number;
  months: number;
  days: number;
  totalDays: number;
  totalWeeks: number;
  olderPerson: 'Person 1' | 'Person 2' | 'Same age';
  formula: string;
  steps: string[];
}

export function calcAgeDifference(dob1Str: string, dob2Str: string): AgeDifferenceResult {
  const d1 = parseISODateUTC(dob1Str, 'First Birth Date');
  const d2 = parseISODateUTC(dob2Str, 'Second Birth Date');

  const msPerDay = 86_400_000;
  const totalDays = Math.abs(Math.round((d2.getTime() - d1.getTime()) / msPerDay));
  const totalWeeks = roundSmart(totalDays / 7, 2);

  if (d1.getTime() === d2.getTime()) {
    return {
      years: 0,
      months: 0,
      days: 0,
      totalDays: 0,
      totalWeeks: 0,
      olderPerson: 'Same age',
      formula: 'Age Difference = |Birth Date 2 - Birth Date 1|',
      steps: ['Both birth dates are identical. The age difference is 0 days.'],
    };
  }

  const earlier = d1.getTime() < d2.getTime() ? d1 : d2;
  const later = d1.getTime() < d2.getTime() ? d2 : d1;
  const olderPerson = d1.getTime() < d2.getTime() ? 'Person 1' : 'Person 2';
  const { years, months, days } = diffYMD(earlier, later);

  return {
    years,
    months,
    days,
    totalDays,
    totalWeeks,
    olderPerson,
    formula: 'Age Difference = Later Birth Date - Earlier Birth Date',
    steps: [
      `Earlier birth date: ${earlier.toISOString().slice(0, 10)} (${olderPerson} is older)`,
      `Later birth date: ${later.toISOString().slice(0, 10)}`,
      `Exact calendar gap: ${years} years, ${months} months, and ${days} days (${totalDays.toLocaleString('en-US')} total days)`,
    ],
  };
}

export interface BirthdayCountdownResult {
  nextBirthdayISO: string;
  weekday: string;
  turningAge: number;
  remainingDays: number;
  remainingWeeks: number;
  isBirthdayToday: boolean;
  formula: string;
  steps: string[];
}

const WEEKDAYS = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];

export function calcBirthdayCountdown(dobStr: string, todayStr: string): BirthdayCountdownResult {
  const dob = parseISODateUTC(dobStr, 'Date of Birth');
  const today = parseISODateUTC(todayStr, 'Current Date');

  if (today.getTime() < dob.getTime()) {
    throw new Error('Date of birth cannot be in the future.');
  }

  const birthMonth = dob.getUTCMonth();
  const birthDay = dob.getUTCDate();
  const makeBirthday = (yr: number) => {
    if (birthMonth === 1 && birthDay === 29) {
      const isLeap = (yr % 4 === 0 && yr % 100 !== 0) || yr % 400 === 0;
      return new Date(Date.UTC(yr, 1, isLeap ? 29 : 28));
    }
    return new Date(Date.UTC(yr, birthMonth, birthDay));
  };

  let targetYear = today.getUTCFullYear();
  let nextBday = makeBirthday(targetYear);
  const isBirthdayToday = nextBday.getTime() === today.getTime();

  if (nextBday.getTime() < today.getTime()) {
    targetYear += 1;
    nextBday = makeBirthday(targetYear);
  }

  const remainingDays = Math.round((nextBday.getTime() - today.getTime()) / 86_400_000);
  const remainingWeeks = roundSmart(remainingDays / 7, 1);
  const turningAge = targetYear - dob.getUTCFullYear();
  const weekday = WEEKDAYS[nextBday.getUTCDay()];
  const nextBirthdayISO = nextBday.toISOString().slice(0, 10);

  return {
    nextBirthdayISO,
    weekday,
    turningAge,
    remainingDays,
    remainingWeeks,
    isBirthdayToday,
    formula: 'Days Remaining = Next Birthday Date - Current Date',
    steps: [
      `Next birthday date: ${nextBirthdayISO} (${weekday})`,
      `Upcoming milestone age: ${turningAge} years old`,
      `Days remaining from ${todayStr}: ${remainingDays} days (${remainingWeeks} weeks)`,
    ],
  };
}

export interface DateDifferenceResult {
  totalDays: number;
  weeks: number;
  remainingDaysAfterWeeks: number;
  years: number;
  months: number;
  days: number;
  inclusive: boolean;
  formula: string;
  steps: string[];
}

export function calcDateDifference(
  startStr: string,
  endStr: string,
  inclusive = false
): DateDifferenceResult {
  const start = parseISODateUTC(startStr, 'Start Date');
  const end = parseISODateUTC(endStr, 'End Date');

  const earlier = start.getTime() <= end.getTime() ? start : end;
  const later = start.getTime() <= end.getTime() ? end : start;

  const adjustedEnd = inclusive ? new Date(later.getTime() + 86_400_000) : later;
  const totalDays = Math.round((adjustedEnd.getTime() - earlier.getTime()) / 86_400_000);
  const weeks = Math.floor(totalDays / 7);
  const remainingDaysAfterWeeks = totalDays % 7;
  const { years, months, days } = diffYMD(earlier, adjustedEnd);

  return {
    totalDays,
    weeks,
    remainingDaysAfterWeeks,
    years,
    months,
    days,
    inclusive,
    formula: inclusive
      ? 'Total Days (Inclusive) = (End Date - Start Date) + 1 day'
      : 'Total Days (Exclusive) = End Date - Start Date',
    steps: [
      `Start date: ${startStr} | End date: ${endStr} (${inclusive ? 'Inclusive of end date' : 'Exclusive of end date'})`,
      `Total days: ${totalDays.toLocaleString('en-US')} days`,
      `Weeks breakdown: ${weeks.toLocaleString('en-US')} weeks and ${remainingDaysAfterWeeks} days`,
      `Calendar breakdown: ${years} years, ${months} months, and ${days} days`,
    ],
  };
}

export interface WorkingDaysResult {
  totalCalendarDays: number;
  workingDays: number;
  weekendDays: number;
  holidayDaysExcluded: number;
  formula: string;
  steps: string[];
}

export function calcWorkingDays(
  startStr: string,
  endStr: string,
  weekendDaysOfWeek: number[] = [0, 6],
  customHolidays: string[] = [],
  inclusive = true
): WorkingDaysResult {
  const start = parseISODateUTC(startStr, 'Start Date');
  const end = parseISODateUTC(endStr, 'End Date');

  if (end.getTime() < start.getTime()) {
    throw new Error('End Date must be on or after Start Date.');
  }

  const holidaySet = new Set(
    customHolidays
      .map((h) => h.trim())
      .filter((h) => /^\d{4}-\d{2}-\d{2}$/.test(h))
  );
  const weekendSet = new Set(weekendDaysOfWeek);

  let totalCalendarDays = 0;
  let workingDays = 0;
  let weekendDays = 0;
  let holidayDaysExcluded = 0;

  const limitTime = inclusive ? end.getTime() : end.getTime() - 86_400_000;
  for (let t = start.getTime(); t <= limitTime; t += 86_400_000) {
    totalCalendarDays += 1;
    const cur = new Date(t);
    const iso = cur.toISOString().slice(0, 10);
    const dow = cur.getUTCDay();

    if (weekendSet.has(dow)) {
      weekendDays += 1;
    } else if (holidaySet.has(iso)) {
      holidayDaysExcluded += 1;
    } else {
      workingDays += 1;
    }
  }

  return {
    totalCalendarDays,
    workingDays,
    weekendDays,
    holidayDaysExcluded,
    formula: 'Working Days = Total Days - Weekend Days - Weekday Holidays',
    steps: [
      `Evaluated ${totalCalendarDays} calendar days from ${startStr} to ${endStr}`,
      `Subtracted ${weekendDays} configured weekend days`,
      `Subtracted ${holidayDaysExcluded} matching weekday holidays`,
      `Net working days: ${workingDays} business days`,
    ],
  };
}

export interface TimeDurationResult {
  totalSeconds: number;
  totalMinutes: number;
  totalHours: number;
  hours: number;
  minutes: number;
  seconds: number;
  crossedMidnight: boolean;
  formula: string;
  steps: string[];
}

function parseTimeSeconds(timeStr: string, label: string): number {
  const match = /^(\d{1,2}):(\d{2})(?::(\d{2}))?$/.exec(timeStr.trim());
  if (!match) {
    throw new Error(`Please enter a valid time for ${label}.`);
  }
  const h = Number(match[1]);
  const m = Number(match[2]);
  const s = Number(match[3] || 0);
  if (h > 23 || m > 59 || s > 59) {
    throw new Error(`${label} must use valid 24-hour clock values.`);
  }
  return h * 3600 + m * 60 + s;
}

export function calcTimeDuration(
  startTime: string,
  endTime: string,
  startDate?: string,
  endDate?: string
): TimeDurationResult {
  const startSec = parseTimeSeconds(startTime, 'Start Time');
  const endSec = parseTimeSeconds(endTime, 'End Time');

  let diffSec = 0;
  let crossedMidnight = false;

  if (startDate && endDate) {
    const sDate = parseISODateUTC(startDate, 'Start Date');
    const eDate = parseISODateUTC(endDate, 'End Date');
    const dayDiff = Math.round((eDate.getTime() - sDate.getTime()) / 86_400_000);
    diffSec = dayDiff * 86400 + (endSec - startSec);
    if (diffSec < 0) {
      throw new Error('End date and time must be after start date and time.');
    }
    crossedMidnight = dayDiff > 0;
  } else {
    if (endSec >= startSec) {
      diffSec = endSec - startSec;
    } else {
      diffSec = 86400 - startSec + endSec;
      crossedMidnight = true;
    }
  }

  const hours = Math.floor(diffSec / 3600);
  const minutes = Math.floor((diffSec % 3600) / 60);
  const seconds = diffSec % 60;
  const totalMinutes = roundSmart(diffSec / 60, 2);
  const totalHours = roundSmart(diffSec / 3600, 4);

  return {
    totalSeconds: diffSec,
    totalMinutes,
    totalHours,
    hours,
    minutes,
    seconds,
    crossedMidnight,
    formula: crossedMidnight
      ? 'Duration = (24:00:00 - Start Time) + End Time (+ Multi-Day Offset)'
      : 'Duration = End Time - Start Time',
    steps: [
      `Start time: ${startTime}${startDate ? ` (${startDate})` : ''} | End time: ${endTime}${endDate ? ` (${endDate})` : ''}`,
      crossedMidnight ? 'Overnight / multi-day boundary detected and accounted for automatically' : 'Same-day duration calculated directly',
      `Exact breakdown: ${hours} hours, ${minutes} minutes, ${seconds} seconds (${formatNumber(totalHours, 2)} total hours)`,
    ],
  };
}
