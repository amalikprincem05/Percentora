import { describe, it } from 'node:test';
import assert from 'node:assert/strict';
import {
  calcPercentOf,
  calcWhatPercent,
  calcWholeFromPercent,
  calcPercentageChange,
  calcApplyPercentageChange,
  calcDiscount,
  simplifyRatio,
  solveProportion,
} from '../src/lib/calculators';

describe('Percentora Calculation Engine', () => {
  it('computes X% of Y accurately', () => {
    assert.equal(calcPercentOf(25, 480).value, 120);
    assert.equal(calcPercentOf(15, 84).value, 12.6);
  });

  it('computes what percentage X is of Y', () => {
    assert.equal(calcWhatPercent(42, 50).value, 84);
    assert.throws(() => calcWhatPercent(10, 0));
  });

  it('reverse-calculates whole from percentage', () => {
    assert.equal(calcWholeFromPercent(60, 20).value, 300);
  });

  it('computes percentage increase and decrease accurately', () => {
    const inc = calcPercentageChange(8000, 10000);
    assert.equal(inc.percentageChange, 25);
    assert.equal(inc.direction, 'increase');

    const dec = calcPercentageChange(1200, 960);
    assert.equal(dec.percentageChange, -20);
    assert.equal(dec.direction, 'decrease');

    const applied = calcApplyPercentageChange(200, 15, 'increase');
    assert.equal(applied.finalValue, 230);
  });

  it('computes single and stacked discounts with tax', () => {
    const res = calcDiscount(100, 40, 20, 10);
    assert.equal(res.subtotalAfterDiscounts, 48);
    assert.equal(res.totalSavings, 52);
    assert.equal(res.finalPrice, 52.8);
  });

  it('simplifies ratios and solves proportions', () => {
    const ratio = simplifyRatio(1920, 1080);
    assert.equal(ratio.simplifiedA, 16);
    assert.equal(ratio.simplifiedB, 9);

    const prop = solveProportion(16, 9, 1280, null);
    assert.equal(prop.solvedValue, 720);
  });
});
