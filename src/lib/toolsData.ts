export interface ToolMeta {
  slug: string;
  name: string;
  shortName: string;
  description: string;
  icon: string;
  badge: string;
  formulaPreview: string;
  keywords: string[];
}

export const TOOLS_LIST: ToolMeta[] = [
  {
    slug: 'percentage-calculator',
    name: 'Percentage Calculator',
    shortName: 'Percentage',
    description: 'Compute X% of Y, find what percentage X is of Y, or reverse-calculate the original total from a known percentage.',
    icon: 'bi-percent',
    badge: 'Core Math',
    formulaPreview: '(Part ÷ Whole) × 100',
    keywords: ['percentage calculator', 'percent of number', 'what percent is', 'reverse percentage'],
  },
  {
    slug: 'percentage-increase-decrease-calculator',
    name: 'Percentage Increase & Decrease Calculator',
    shortName: 'Increase / Decrease',
    description: 'Measure percentage growth or decline between two values, or apply a percentage markup or reduction to any starting number.',
    icon: 'bi-graph-up-arrow',
    badge: 'Growth & Change',
    formulaPreview: '[(New − Old) ÷ |Old|] × 100',
    keywords: ['percentage increase calculator', 'percentage decrease', 'percent change formula', 'growth rate'],
  },
  {
    slug: 'discount-calculator',
    name: 'Discount Calculator',
    shortName: 'Discount',
    description: 'Calculate sale prices, total savings, stacked coupon discounts, and optional sales tax at checkout in seconds.',
    icon: 'bi-tag',
    badge: 'Shopping & Retail',
    formulaPreview: 'Price × (1 − Discount%)',
    keywords: ['discount calculator', 'sale price calculator', 'percent off calculator', 'stacked discount'],
  },
  {
    slug: 'ratio-calculator',
    name: 'Ratio Calculator',
    shortName: 'Ratio & Proportion',
    description: 'Simplify complex ratios to lowest whole terms, view percentage shares, and solve missing values in proportions (A:B = C:D).',
    icon: 'bi-aspect-ratio',
    badge: 'Proportions',
    formulaPreview: 'A : B = C : D',
    keywords: ['ratio calculator', 'simplify ratio', 'proportion solver', 'aspect ratio calculator'],
  },
];
