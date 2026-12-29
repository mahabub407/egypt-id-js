import { describe, expect, it } from 'vitest';
import { isBornBefore } from '../src/index.js';

// Fabricated IDs only: century digit, YYMMDD birth date, governorate 01 and made-up digits.
const ID = '29901150101234'; // born 1999-01-15

describe('isBornBefore', () => {
  it('returns true when the birth date is before the date', () => {
    expect(isBornBefore(ID, '1999-01-16')).toBe(true);
    expect(isBornBefore(ID, '2000-01-01')).toBe(true);
    expect(isBornBefore('30002290101234', '2000-03-01')).toBe(true); // 2000-02-29
  });

  it('returns false when the birth date is after the date or on it', () => {
    expect(isBornBefore(ID, '1999-01-15')).toBe(false);
    expect(isBornBefore(ID, '1999-01-14')).toBe(false);
    expect(isBornBefore('30508200201241', '2005-08-20')).toBe(false); // 2005-08-20
  });

  it('accepts a Date and compares its UTC calendar day', () => {
    expect(isBornBefore(ID, new Date(Date.UTC(1999, 0, 16)))).toBe(true);
    expect(isBornBefore(ID, new Date(Date.UTC(1999, 0, 15, 23, 59, 59)))).toBe(false);
    expect(isBornBefore(ID, new Date(Date.UTC(1999, 0, 14)))).toBe(false);
  });

  it('returns false for invalid IDs without throwing', () => {
    expect(isBornBefore('invalid', '2000-01-01')).toBe(false);
    expect(isBornBefore('', '2000-01-01')).toBe(false);
    expect(isBornBefore('30002300101234', '2030-01-01')).toBe(false); // invalid date 2000-02-30
  });

  it('returns false for invalid date strings without throwing', () => {
    for (const date of ['', 'not a date', '2000-02-30', '2000-13-01', '1999/01/16', '1999-1-16', '2000-01-01T00:00:00Z']) {
      expect(isBornBefore(ID, date), date).toBe(false);
    }
  });

  it('returns false for non-date inputs without throwing', () => {
    for (const date of [new Date('nope'), 946684800000, null, undefined, {}, [], true]) {
      expect(isBornBefore(ID, date)).toBe(false);
    }
  });
});
