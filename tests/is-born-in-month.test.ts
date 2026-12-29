import { describe, expect, it } from 'vitest';
import { isBornInMonth } from '../src/index.js';

// Fabricated IDs only: century digit, YYMMDD birth date, governorate 01 and made-up digits.
describe('isBornInMonth', () => {
  it('returns true when the birth month matches', () => {
    expect(isBornInMonth('29901150101234', 1)).toBe(true); // 1999-01-15
    expect(isBornInMonth('30002290101234', 2)).toBe(true); // 2000-02-29
    expect(isBornInMonth('30508200201241', 8)).toBe(true); // 2005-08-20
    expect(isBornInMonth('29912310101234', 12)).toBe(true); // 1999-12-31
  });

  it('returns false when the birth month does not match', () => {
    expect(isBornInMonth('29901150101234', 2)).toBe(false);
    expect(isBornInMonth('29912310101234', 1)).toBe(false);
    expect(isBornInMonth('30508200201241', 7)).toBe(false);
  });

  it('returns false for invalid IDs without throwing', () => {
    expect(isBornInMonth('invalid', 1)).toBe(false);
    expect(isBornInMonth('', 1)).toBe(false);
    expect(isBornInMonth('30002300101234', 2)).toBe(false); // invalid date 2000-02-30
    expect(isBornInMonth('29913010101234', 13)).toBe(false); // invalid month 13
  });

  it('returns false for invalid month values without throwing', () => {
    for (const month of [0, 13, -1, 1.5, Number.NaN, Number.POSITIVE_INFINITY, '1', '01', null, undefined, {}, [1]]) {
      expect(isBornInMonth('29901150101234', month)).toBe(false);
    }
  });
});
