import { describe, expect, it } from 'vitest';
import { getAgeInMonths } from '../src/index.js';

// Fabricated IDs only: century digit, YYMMDD birth date, governorate 01 and made-up digits.
const id = '29901150101234'; // born 1999-01-15
const on = (date: string) => new Date(`${date}T12:00:00Z`);

describe('getAgeInMonths', () => {
  it('is 0 on the day of birth and before the first monthly anniversary', () => {
    expect(getAgeInMonths(id, on('1999-01-15'))).toBe(0);
    expect(getAgeInMonths(id, on('1999-02-14'))).toBe(0);
  });

  it('counts a month once the same day of the month is reached', () => {
    expect(getAgeInMonths(id, on('1999-02-15'))).toBe(1);
    expect(getAgeInMonths(id, on('1999-12-14'))).toBe(10);
    expect(getAgeInMonths(id, on('2000-01-15'))).toBe(12);
    expect(getAgeInMonths(id, on('2026-12-27'))).toBe(335);
  });

  it('uses UTC dates', () => {
    expect(getAgeInMonths(id, new Date(Date.UTC(1999, 1, 14, 23, 59)))).toBe(0);
    expect(getAgeInMonths(id, new Date(Date.UTC(1999, 1, 15, 0, 0)))).toBe(1);
  });

  it('completes a month for a day the next month lacks on the day after', () => {
    const jan31 = '29901310101234';
    expect(getAgeInMonths(jan31, on('1999-02-28'))).toBe(0);
    expect(getAgeInMonths(jan31, on('1999-03-01'))).toBe(1);
    expect(getAgeInMonths('30002290101234', on('2001-02-28'))).toBe(11); // born 2000-02-29
    expect(getAgeInMonths('30002290101234', on('2001-03-01'))).toBe(12);
  });

  it('returns null for invalid IDs and birth dates after the reference date', () => {
    expect(getAgeInMonths('invalid', on('2020-01-01'))).toBeNull();
    expect(getAgeInMonths('', on('2020-01-01'))).toBeNull();
    expect(getAgeInMonths(id, on('1999-01-14'))).toBeNull();
  });

  it('defaults to today', () => {
    expect(getAgeInMonths(id)).toBe(getAgeInMonths(id, new Date()));
  });
});
