import test from 'node:test';
import assert from 'node:assert/strict';
import { calculate } from '../nasiya.mjs';

const price = 10_000_000;

test('README examples', () => {
  const rows = [
    [0, 25, 2_500_000, 12_500_000, 12_500_000, 1_041_666, 1_041_674],
    [0, 30, 3_000_000, 13_000_000, 13_000_000, 1_083_333, 1_083_337],
    [0, 35, 3_500_000, 13_500_000, 13_500_000, 1_125_000, 1_125_000],
    [3_000_000, 30, 2_100_000, 9_100_000, 12_100_000, 758_333, 758_337],
  ];
  for (const [prepay, markup, markupAmount, financed, total, monthly, last] of rows) {
    const r = calculate({ price, prepay, markup });
    assert.deepEqual([r.markupAmount, r.financed, r.total, r.monthly, r.last], [markupAmount, financed, total, monthly, last]);
  }
});

test('schedule always adds up to the financed amount', () => {
  for (const p of [1, 999, 1_234_567, 9_999_999]) for (const markup of [0, 25, 32.5, 35]) for (const months of [1, 4, 7, 12, 60]) {
    const r = calculate({ price: p, markup, months });
    assert.equal(r.schedule.length, months);
    assert.equal(r.schedule.reduce((a, b) => a + b, 0), r.financed);
  }
});

test('invalid input is rejected', () => {
  for (const bad of [{ price: 0, markup: 30 }, { price, markup: -1 }, { price, prepay: price, markup: 30 }, { price, markup: 30, months: 0 }, { price: 1.5, markup: 30 }, { price }])
    assert.throws(() => calculate(bad), RangeError);
});
