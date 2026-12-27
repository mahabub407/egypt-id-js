import { describe, expect, it } from 'vitest';
import { getBirthWeekday } from '../src/index.js';

// Fabricated IDs only: century digit, YYMMDD birth date, governorate 01 and made-up digits.
describe('getBirthWeekday', () => {
  it('returns the weekday as Date.getUTCDay() counts it', () => {
    expect(getBirthWeekday('29005170101234')).toBe(4); // Thursday 1990-05-17
    expect(getBirthWeekday('30001160101234')).toBe(0); // Sunday 2000-01-16
    expect(getBirthWeekday('30001150101234')).toBe(6); // Saturday 2000-01-15
    expect(getBirthWeekday('30002290101234')).toBe(2); // Tuesday 2000-02-29
  });

  it('returns null for invalid IDs', () => {
    expect(getBirthWeekday('invalid')).toBeNull();
    expect(getBirthWeekday('')).toBeNull();
    expect(getBirthWeekday('29902300101234')).toBeNull(); // 30 February
  });
});
