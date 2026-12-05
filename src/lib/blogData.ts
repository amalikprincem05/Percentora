export interface BlogPost {
  slug: string;
  title: string;
  excerpt: string;
  category: 'Percentage Basics' | 'Shopping & Discounts' | 'Business & Finance' | 'Ratios & Proportions';
  publishedAt: string;
  readingTime: string;
  author: string;
  imageUrl: string;
  imageAlt: string;
  relatedToolSlug: string;
  content: {
    heading: string;
    paragraphs: string[];
    formula?: string;
    example?: string;
  }[];
}

export const BLOG_POSTS: BlogPost[] = [
  {
    slug: 'how-to-calculate-percentages-without-mistakes',
    title: 'How to Calculate Percentages in Your Head and Avoid Common Mistakes',
    excerpt: 'Learn the 10% and 1% mental math anchor method, understand the three core percentage equations, and stop reversing base denominators.',
    category: 'Percentage Basics',
    publishedAt: '2026-11-12',
    readingTime: '5 min read',
    author: 'Percentora Editorial Team',
    imageUrl: 'https://images.unsplash.com/photo-1554224155-6726b3ff858f?auto=format&fit=crop&w=1200&q=80',
    imageAlt: 'Calculator, financial notes, and pen on a clean desk',
    relatedToolSlug: 'percentage-calculator',
    content: [
      {
        heading: 'Why Percentages Trip People Up',
        paragraphs: [
          'A percentage simply means "per one hundred." Whenever you see 25%, you are looking at the fraction 25/100, or the decimal 0.25. Most calculation errors happen not from bad multiplication, but from picking the wrong base number as 100%.',
          'For example, increasing $100 by 20% gives $120, yet decreasing $120 by 20% drops you to $96—not back to $100—because the base changed from 100 to 120.',
        ],
        formula: 'Percentage Value = (Percentage ÷ 100) × Base Value',
        example: 'To find 18% of 250: 0.18 × 250 = 45.',
      },
      {
        heading: 'The 10% and 1% Anchor Trick',
        paragraphs: [
          'You can compute almost any percentage mentally by breaking it into chunks of 10% (move the decimal left one place) and 1% (move the decimal left two places).',
          'Need 15% of $84 for a restaurant tip? 10% is $8.40, half of that (5%) is $4.20, and adding them together yields $12.60.',
        ],
      },
    ],
  },
  {
    slug: 'percentage-increase-vs-percentage-decrease-explained',
    title: 'Percentage Increase vs. Percentage Decrease: Formulas & Real Examples',
    excerpt: 'Understand how analysts track revenue growth, price drops, and year-over-year performance using accurate percentage change formulas.',
    category: 'Business & Finance',
    publishedAt: '2026-11-15',
    readingTime: '6 min read',
    author: 'Percentora Editorial Team',
    imageUrl: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=1200&q=80',
    imageAlt: 'Business growth charts and analytics dashboard on a laptop screen',
    relatedToolSlug: 'percentage-increase-decrease-calculator',
    content: [
      {
        heading: 'The Golden Rule of Percentage Change',
        paragraphs: [
          'Whether a value goes up or down, percentage change is always measured relative to the original (starting) value. Subtract the old value from the new value, divide by the absolute old value, and multiply by 100.',
          'A positive result indicates a percentage increase, while a negative result indicates a percentage decrease.',
        ],
        formula: 'Percentage Change = [(Final Value − Initial Value) ÷ |Initial Value|] × 100',
        example: 'If monthly website visitors rise from 4,000 to 5,200: [(5200 − 4000) ÷ 4000] × 100 = +30% increase.',
      },
      {
        heading: 'Percentage Points vs. Percent Change',
        paragraphs: [
          'If an interest rate rises from 4% to 6%, it rose by 2 percentage points, which is actually a 50% relative increase (2 ÷ 4 = 0.50). Distinguishing the two prevents major financial misinterpretations.',
        ],
      },
    ],
  },
  {
    slug: 'why-stacked-discounts-are-smaller-than-you-think',
    title: 'Why "40% Off + Extra 20% Off" Does Not Equal 60% Off',
    excerpt: 'Retailers love stacked promotions. Discover the exact math behind successive discounts and how to find your true effective discount rate.',
    category: 'Shopping & Discounts',
    publishedAt: '2026-11-18',
    readingTime: '4 min read',
    author: 'Percentora Editorial Team',
    imageUrl: 'https://images.unsplash.com/photo-1607082348824-0a96f2a4b9da?auto=format&fit=crop&w=1200&q=80',
    imageAlt: 'Retail shopping bags and seasonal sale discount tags',
    relatedToolSlug: 'discount-calculator',
    content: [
      {
        heading: 'How Successive Discounts Work',
        paragraphs: [
          'When a store offers 40% off an item and an extra 20% off at checkout, the second discount applies to the already-reduced price—not the original price tag.',
          'On a $100 jacket, 40% off brings the price to $60. Taking an extra 20% off $60 saves $12, leaving a final price of $48. Your total savings is 52%, not 60%.',
        ],
        formula: 'Effective Discount = 1 − [(1 − d₁) × (1 − d₂)]',
        example: '1 − (0.60 × 0.80) = 1 − 0.48 = 0.52 (52% total savings).',
      },
      {
        heading: 'Accounting for Sales Tax',
        paragraphs: [
          'In most jurisdictions, sales tax is calculated on the final discounted subtotal rather than the pre-sale sticker price, giving shoppers a slight additional tax saving.',
        ],
      },
    ],
  },
  {
    slug: 'practical-guide-to-ratios-and-proportions',
    title: 'Mastering Ratios and Proportions: Cooking, Screen Resolutions & Finance',
    excerpt: 'From scaling recipes and mixing solutions to sizing 16:9 displays, learn how to simplify ratios and solve unknown proportions.',
    category: 'Ratios & Proportions',
    publishedAt: '2026-11-21',
    readingTime: '5 min read',
    author: 'Percentora Editorial Team',
    imageUrl: 'https://images.unsplash.com/photo-1509228468518-180dd4864904?auto=format&fit=crop&w=1200&q=80',
    imageAlt: 'Geometric proportions, ruler, and mathematical equations on paper',
    relatedToolSlug: 'ratio-calculator',
    content: [
      {
        heading: 'What a Ratio Actually Tells You',
        paragraphs: [
          'A ratio compares the relative size of two or more quantities. A 3:2 ratio means that for every 3 units of the first ingredient, you need 2 units of the second—making 5 total parts altogether.',
          'Converting a ratio to percentages is effortless: divide each side by the sum of all parts. In a 3:2 ratio, the first share is 3/5 (60%) and the second share is 2/5 (40%).',
        ],
        formula: 'A : B = C : D  ⇒  A × D = B × C',
        example: 'To scale a 16:9 video resolution to a width of 1920px: 16 / 9 = 1920 / H → H = (9 × 1920) ÷ 16 = 1080px.',
      },
    ],
  },
  {
    slug: 'reverse-percentage-how-to-find-original-price-before-tax',
    title: 'Reverse Percentages: How to Find the Original Price Before Tax or Discount',
    excerpt: 'Know the final receipt total but need the pre-tax or pre-sale sticker price? Learn why subtracting the tax rate directly gives the wrong answer.',
    category: 'Percentage Basics',
    publishedAt: '2026-11-24',
    readingTime: '5 min read',
    author: 'Percentora Editorial Team',
    imageUrl: 'https://images.unsplash.com/photo-1554224154-26032ffc0d07?auto=format&fit=crop&w=1200&q=80',
    imageAlt: 'Printed retail receipt and budget ledger on table',
    relatedToolSlug: 'percentage-calculator',
    content: [
      {
        heading: 'Why Subtracting Sales Tax Doesn’t Work',
        paragraphs: [
          'Suppose an item costs $110 after a 10% sales tax. If you subtract 10% of $110 ($11), you get $99—not the true original price of $100.',
          'Because the tax was added to the original 100% price, the final receipt represents 110% (or 1.10) of the pre-tax price. Dividing by 1.10 recovers the exact starting price.',
        ],
        formula: 'Original Price = Final Price ÷ (1 + Tax Rate)   |   Pre-Sale Price = Sale Price ÷ (1 − Discount Rate)',
        example: 'An item on sale for $68 after a 15% discount had an original price of: $68 ÷ (1 − 0.15) = $68 ÷ 0.85 = $80.',
      },
    ],
  },
  {
    slug: 'profit-margin-vs-markup-percentage-explained',
    title: 'Profit Margin vs. Markup Percentage: A Guide for Small Business Owners',
    excerpt: 'Confusing margin and markup can silently erode business profits. Learn the exact difference and how to convert between them.',
    category: 'Business & Finance',
    publishedAt: '2026-11-27',
    readingTime: '6 min read',
    author: 'Percentora Editorial Team',
    imageUrl: 'https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?auto=format&fit=crop&w=1200&q=80',
    imageAlt: 'Small business owner reviewing product pricing and point-of-sale terminal',
    relatedToolSlug: 'percentage-increase-decrease-calculator',
    content: [
      {
        heading: 'Markup Is Based on Cost; Margin Is Based on Selling Price',
        paragraphs: [
          'If you buy a product for $60 and sell it for $100, your gross profit is $40. Your markup percentage is $40 ÷ $60 = 66.67%, whereas your profit margin is $40 ÷ $100 = 40%.',
          'Because selling price is always higher than cost (for profitable items), your markup percentage will always be higher than your profit margin percentage.',
        ],
        formula: 'Markup % = [(Price − Cost) ÷ Cost] × 100   |   Margin % = [(Price − Cost) ÷ Price] × 100',
        example: 'To achieve a 25% profit margin on a $75 cost item: Selling Price = $75 ÷ (1 − 0.25) = $100 (a 33.33% markup).',
      },
    ],
  },
  {
    slug: 'black-friday-and-holiday-sale-math-traps',
    title: '5 Common Retail Discount Traps and How to Spot Fake Deals',
    excerpt: 'From inflated anchor prices to "Up to 70% Off" signs and BOGO math, use quick percentage checks before clicking checkout.',
    category: 'Shopping & Discounts',
    publishedAt: '2026-12-01',
    readingTime: '5 min read',
    author: 'Percentora Editorial Team',
    imageUrl: 'https://images.unsplash.com/photo-1483985988355-763728e1935b?auto=format&fit=crop&w=1200&q=80',
    imageAlt: 'Shoppers browsing seasonal promotions in a modern retail store',
    relatedToolSlug: 'discount-calculator',
    content: [
      {
        heading: 'Decoding BOGO and Bundle Promotions',
        paragraphs: [
          '"Buy One, Get One Free" sounds like 100% off, yet across two identical items you are paying half price per item—a true 50% discount.',
          'Similarly, "Buy One, Get One 50% Off" saves 25% overall across two equal-priced items, and even less if the second item is cheaper.',
        ],
        formula: 'BOGO Effective Discount % = [Discount on 2nd Item ÷ (Price₁ + Price₂)] × 100',
        example: 'Buy a $40 shirt and get a second $40 shirt 50% off ($20): Total saved = $20 out of $80 = 25% off.',
      },
    ],
  },
  {
    slug: 'how-aspect-ratios-and-image-scaling-work',
    title: 'How Aspect Ratios Work: Scaling 16:9, 4:3, and Social Media Images Without Distortion',
    excerpt: 'Learn how designers, video editors, and developers calculate exact pixel dimensions using simple cross-multiplication ratios.',
    category: 'Ratios & Proportions',
    publishedAt: '2026-12-04',
    readingTime: '4 min read',
    author: 'Percentora Editorial Team',
    imageUrl: 'https://images.unsplash.com/photo-1517694712202-14dd9538aa97?auto=format&fit=crop&w=1200&q=80',
    imageAlt: 'Widescreen monitor displaying digital design layout and aspect ratio grid',
    relatedToolSlug: 'ratio-calculator',
    content: [
      {
        heading: 'Preserving Proportions When Resizing Media',
        paragraphs: [
          'Every screen and photograph has an aspect ratio comparing its width to its height. Common standards include 16:9 for widescreen video, 4:5 for portrait social posts, and 1:1 for square thumbnails.',
          'If you change the width without solving the proportion for the new height, images appear stretched or cropped.',
        ],
        formula: 'New Height = (Original Height × New Width) ÷ Original Width',
        example: 'Resizing a 1920×1080 (16:9) banner down to 800px wide: Height = (9 × 800) ÷ 16 = 450px.',
      },
    ],
  },
];