import { describe, expect, it } from 'vitest';
import { isBornInGovernorate } from '../src/index.js';

// Fabricated IDs only: century digit, YYMMDD birth date, governorate code and made-up digits.
const cairo = '29901150101234';
const beheira = '29901151801234';
const abroad = '29901158801234';

describe('isBornInGovernorate', () => {
  it('matches a two-digit string code', () => {
    expect(isBornInGovernorate(cairo, '01')).toBe(true);
    expect(isBornInGovernorate(beheira, '18')).toBe(true);
    expect(isBornInGovernorate(abroad, '88')).toBe(true);
    expect(isBornInGovernorate(cairo, '18')).toBe(false);
  });

  it('matches a number code, with the leading zero added', () => {
    expect(isBornInGovernorate(cairo, 1)).toBe(true);
    expect(isBornInGovernorate(beheira, 18)).toBe(true);
    expect(isBornInGovernorate(cairo, 2)).toBe(false);
  });

  it('reads Arabic-Indic digits and spaces in the code and the ID', () => {
    expect(isBornInGovernorate(cairo, '٠١')).toBe(true);
    expect(isBornInGovernorate(cairo, ' 01 ')).toBe(true);
    expect(isBornInGovernorate('٢٩٩٠١١٥٠١٠١٢٣٤', '01')).toBe(true);
  });

  it('returns false for invalid codes', () => {
    for (const code of ['1', '001', 'ab', '', 1.5, -1, 100, NaN, null, undefined, {}, ['01']]) {
      expect(isBornInGovernorate(cairo, code)).toBe(false);
    }
  });

  it('returns false for invalid IDs', () => {
    expect(isBornInGovernorate('invalid', '01')).toBe(false);
    expect(isBornInGovernorate('', '01')).toBe(false);
    expect(isBornInGovernorate('29901159901234', '99')).toBe(false); // no governorate 99
  });
});
