/**
 * The money test kit: twelve cases with exact data and expected results, every number pinned in money.test.mjs.
 */
export const CASES = [
  { id: 'MNY-01', area: 'Discount split', data: '3 lines × $12.50, $10.00 order discount', expect: 'Line discounts add up to exactly $10.00 (for example $3.34, $3.33, $3.33). Order total $27.50.' },
  { id: 'MNY-02', area: 'Percent discount', data: '$19.99 + $24.99 + $9.99, 20% off the order', expect: 'One discount value ($10.99 or $11.00) shown identically in cart, checkout, confirmation email, admin order and ERP.' },
  { id: 'MNY-03', area: 'Price import', data: 'Import or enter $19.99, $0.29, $1.15 and $4.35', expect: 'Stored as 1999, 29, 115 and 435 minor units. Never 1998, 28, 114 or 434.' },
  { id: 'MNY-04', area: 'Midpoint', data: 'A line whose discount lands on half a cent: $12.25 at 10% off', expect: '$1.225 rounds to the documented rule ($1.23 half-up, $1.22 half-even) in every system.' },
  { id: 'MNY-05', area: 'Zero-decimal currency', data: 'JPY: ¥1,000 off across 3 × ¥1,250', expect: '¥334 + ¥333 + ¥333. No “¥333.33” anywhere: price, email, invoice or API.' },
  { id: 'MNY-06', area: 'Three-decimal currency', data: 'KWD: 10.000 off across 3 × 12.500', expect: '3.334 + 3.333 + 3.333. Prices show three decimals, not two.' },
  { id: 'MNY-07', area: 'Tax rounding', data: '$19.99 + $4.99 + $7.49 at 8.875%', expect: 'Tax is $2.87 (per line) or $2.88 (per invoice), and storefront, payment capture and ERP use the same one.' },
  { id: 'MNY-08', area: 'Line refunds', data: 'Refund each line of MNY-01 separately', expect: 'Refunds total exactly the amount charged. The last refund is not declined, and nothing is left on the charge.' },
  { id: 'MNY-09', area: 'Partial quantity', data: 'Qty 3 line with a discount: refund 1 unit, then 2', expect: 'The two refunds add up to what the line cost after discount.' },
  { id: 'MNY-10', area: 'Per unit vs per line', data: '7 × $1.43 at 15% off', expect: 'One documented answer: $1.47 (rounded per unit) or $1.50 (rounded per line), everywhere.' },
  { id: 'MNY-11', area: 'Discount bigger than line', data: '$5.00 fixed discount on a single $3.99 item', expect: 'Line total floors at $0.00, the order is never negative, and shipping is only discounted if the rule says so.' },
  { id: 'MNY-12', area: 'Reconciliation', data: 'Export a day of orders from the store and the ERP', expect: 'Order totals match to the cent. Any difference is a defect with an order number, not “rounding”.' },
];

const csvCell = (v) => `"${String(v).replace(/"/g, '""')}"`;
export const toCSV = () =>
  ['ID,Area,Test data,Expected result', ...CASES.map((c) => [c.id, c.area, c.data, c.expect].map(csvCell).join(','))].join('\r\n');
