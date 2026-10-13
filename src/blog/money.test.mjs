// Every figure the "Where did the cent go?" article states in its text is pinned here, so a change to money.js
// that would make the prose wrong fails the build instead.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import {
  roundRat, roundDecimal, toMinor, formatFixed, allocate, percentOff, taxBoth, simulate, floorVictims, money, CURRENCIES,
} from './money.js';
import { CASES, toCSV } from './kit.js';

test('rounding modes on the midpoints', () => {
  assert.equal(roundRat(5, 2, 'half-away'), 3);
  assert.equal(roundRat(-5, 2, 'half-away'), -3);
  assert.equal(roundRat(5, 2, 'half-even'), 2);
  assert.equal(roundRat(7, 2, 'half-even'), 4);
  assert.equal(roundRat(-5, 2, 'half-even'), -2);
  assert.equal(roundRat(5, 2, 'half-ceil'), 3);
  assert.equal(roundRat(-5, 2, 'half-ceil'), -2); // Math.round(-2.5) === -2
  assert.equal(roundRat(-5, 2, 'trunc'), -2);
  assert.equal(Math.round(-2.5), -2);
});

test('exact decimals versus what JavaScript does with floats', () => {
  assert.equal(roundDecimal('1.005', 2, 'half-away'), '1.01');
  assert.equal((1.005).toFixed(2), '1.00');
  assert.equal(Math.round(1.005 * 100) / 100, 1);
  assert.equal(roundDecimal('2.675', 2, 'half-away'), '2.68');
  assert.equal((2.675).toFixed(2), '2.67');
  assert.equal(roundDecimal('12.225', 2, 'half-even'), '12.22');
  assert.equal(0.1 + 0.2, 0.30000000000000004);
  assert.equal(19.99 * 100, 1998.9999999999998);
  assert.equal(1.15 * 100, 114.99999999999999);
});

test('prices become minor units without floats', () => {
  assert.equal(toMinor('19.99'), 1999);
  assert.equal(toMinor('19.9'), 1990);
  assert.equal(toMinor('1000', 0), 1000);
  assert.equal(toMinor('10.000', 3), 10000);
  assert.equal(toMinor('1.999'), null);
  assert.equal(formatFixed(5, 2), '0.05');
  assert.equal(formatFixed(-1999, 2), '-19.99');
});

test('the float-to-cents bug: 573 of the 9,999 prices from $0.01 to $99.99', () => {
  const v = floorVictims();
  assert.equal(v.length, 573);
  assert.deepEqual(v.slice(0, 3), [29, 57, 58]);
  assert.ok(v.includes(1999));
  assert.equal(Math.floor(19.99 * 100), 1998);
});

test('the receipt: $19.99 + $24.99 + $9.99 at 20% off', () => {
  const r = percentOff([1999, 2499, 999], 20);
  assert.equal(r.subtotal, 5497);
  assert.equal(r.order, 1099);
  assert.deepEqual(r.lines, [400, 500, 200]);
  assert.equal(r.linesSum, 1100);
});

test('the split: $10.00 off three $12.50 lines', () => {
  const w = [1250, 1250, 1250];
  assert.deepEqual(allocate(1000, w, 'round-each').parts, [333, 333, 333]);
  assert.deepEqual(allocate(1000, w, 'plug-last').parts, [333, 333, 334]);
  assert.deepEqual(allocate(1000, w, 'largest-remainder').parts, [334, 333, 333]);
  // ¥1,000 off and 10.000 KWD off behave the same way
  assert.deepEqual(allocate(1000, [1250, 1250, 1250], 'round-each').parts.reduce((a, b) => a + b), 999);
  assert.deepEqual(allocate(10000, [12500, 12500, 12500], 'largest-remainder').parts, [3334, 3333, 3333]);
  // refunding every line on its own returns more than was charged
  const charged = 3750 - 1000;
  const refunds = w.map((p, i) => p - allocate(1000, w, 'round-each').parts[i]).reduce((a, b) => a + b);
  assert.equal(refunds - charged, 1);
});

test('largest remainder always sums to the total and never moves a line by more than one unit', () => {
  const next = (() => { let x = 7; return () => (x = (x * 48271) % 2147483647) / 2147483647; })();
  for (let k = 0; k < 2000; k++) {
    const w = Array.from({ length: 1 + Math.floor(next() * 7) }, () => 1 + Math.floor(next() * 20000));
    const total = Math.floor(next() * 50000);
    const { parts, exact } = allocate(total, w, 'largest-remainder');
    assert.equal(parts.reduce((a, b) => a + b, 0), total);
    parts.forEach((p, i) => assert.ok(Math.abs(p - exact[i]) < 1));
  }
});

test('tax per line versus per invoice: $19.99 + $4.99 + $7.49 at 8.875%', () => {
  const t = taxBoth([1999, 499, 749], 8875);
  assert.deepEqual(t.lines, [177, 44, 66]);
  assert.equal(t.perLine, 287);
  assert.equal(t.perInvoice, 288);
});

test('per unit versus per line: 7 x $1.43 at 15% off', () => {
  assert.equal(roundRat(143 * 15, 100) * 7, 147);
  assert.equal(roundRat(143 * 7 * 15, 100), 150);
});

test('the 10,000-order run is deterministic', () => {
  const a = simulate(10000);
  const b = simulate(10000);
  assert.equal(a.mismatched, b.mismatched);
  assert.equal(a.drift, b.drift);
  // the article says "about one order in three"
  assert.equal(a.mismatched, 3490);
  assert.equal(a.drift, 3665);
});

test('currency formatting follows the currency exponent', () => {
  assert.equal(money(1999, CURRENCIES.USD), '$19.99');
  assert.equal(money(333, CURRENCIES.JPY), '¥333');
  assert.match(money(3333, CURRENCIES.KWD), /3\.333/);
});

test('the test kit: midpoint case and CSV shape', () => {
  assert.equal(roundRat(1225 * 10, 100, 'half-away'), 123);
  assert.equal(roundRat(1225 * 10, 100, 'half-even'), 122);
  assert.deepEqual([1999, 29, 115, 435].map((c) => Math.floor(Number(formatFixed(c, 2)) * 100)), [1998, 28, 114, 434]);
  assert.equal(CASES.length, 12);
  assert.equal(toCSV().split('\r\n').length, 13);
});
