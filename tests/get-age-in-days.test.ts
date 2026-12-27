import { describe, expect, it } from 'vitest';
import { getAgeInDays } from '../src/index.js';

// Fabricated IDs only: century digit, YYMMDD birth date, governorate 01 and made-up digits.
const id = '29901150101234'; // born 1999-01-15

describe('getAgeInDays', () => {
  it('counts UTC calendar days from the birth date', () => {
    expect(getAgeInDays(id, '1999-01-15')).toBe(0);
    expect(getAgeInDays(id, '1999-01-16')).toBe(1);
    expect(getAgeInDays(id, '2000-01-15')).toBe(365);
    expect(getAgeInDays(id, '2001-01-15')).toBe(731); // 2000 is a leap year
  });

  it('counts a leap-day birth', () => {
    expect(getAgeInDays('30002290101234', '2000-03-01')).toBe(1);
    expect(getAgeInDays('30002290101234', '2001-02-28')).toBe(365);
  });

  it('takes a Date and ignores the time of day', () => {
    expect(getAgeInDays(id, new Date(Date.UTC(1999, 0, 16, 23, 59)))).toBe(1);
    expect(getAgeInDays(id, new Date(Date.UTC(1999, 0, 16, 0, 1)))).toBe(1);
  });

  it('defaults to today', () => {
    const today = new Date();
    expect(getAgeInDays(id)).toBe(getAgeInDays(id, today));
    expect(getAgeInDays(id)).toBeGreaterThan(9000);
  });

  it('returns null for invalid IDs, invalid dates and dates before birth', () => {
    expect(getAgeInDays('invalid', '2020-01-01')).toBeNull();
    expect(getAgeInDays('', '2020-01-01')).toBeNull();
    expect(getAgeInDays(id, 'not a date')).toBeNull();
    expect(getAgeInDays(id, new Date(Number.NaN))).toBeNull();
    expect(getAgeInDays(id, '1999-01-14')).toBeNull();
  });
});
