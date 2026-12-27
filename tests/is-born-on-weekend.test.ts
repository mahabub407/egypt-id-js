import { describe, expect, it } from 'vitest';
import { isBornOnWeekend } from '../src/index.js';

// Fabricated IDs only: century digit, YYMMDD birth date, governorate 01 and made-up digits.
describe('isBornOnWeekend', () => {
  it('returns true for a Saturday and a Sunday', () => {
    expect(isBornOnWeekend('30001150101234')).toBe(true); // Saturday 2000-01-15
    expect(isBornOnWeekend('30001160101234')).toBe(true); // Sunday 2000-01-16
    expect(isBornOnWeekend('29912260101234')).toBe(true); // Sunday 1999-12-26
  });

  it('returns false for weekdays, Friday included', () => {
    expect(isBornOnWeekend('30001170101234')).toBe(false); // Monday 2000-01-17
    expect(isBornOnWeekend('30002290101234')).toBe(false); // Tuesday 2000-02-29
    expect(isBornOnWeekend('29901150101234')).toBe(false); // Friday 1999-01-15
  });

  it('returns null for invalid IDs', () => {
    expect(isBornOnWeekend('invalid')).toBeNull();
    expect(isBornOnWeekend('')).toBeNull();
    expect(isBornOnWeekend('29902300101234')).toBeNull(); // 30 February
  });
});
