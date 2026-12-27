import { describe, expect, it } from 'vitest';
import { getBirthMonthName } from '../src/index.js';

// Fabricated IDs only: century digit, YYMMDD birth date, governorate 01 and made-up digits.
const born = (mm: string) => `299${mm}150101234`;

describe('getBirthMonthName', () => {
  it('returns the English name by default', () => {
    expect(getBirthMonthName(born('01'))).toBe('January');
    expect(getBirthMonthName(born('07'))).toBe('July');
    expect(getBirthMonthName(born('12'), 'en')).toBe('December');
  });

  it('returns the Arabic name for ar', () => {
    expect(getBirthMonthName(born('01'), 'ar')).toBe('يناير');
    expect(getBirthMonthName(born('07'), 'ar')).toBe('يوليو');
    expect(getBirthMonthName(born('12'), 'ar')).toBe('ديسمبر');
  });

  it('has a name for every month in both locales', () => {
    for (let m = 1; m <= 12; m++) {
      const id = born(String(m).padStart(2, '0'));
      expect(getBirthMonthName(id, 'en')).toMatch(/^[A-Z][a-z]+$/);
      expect(getBirthMonthName(id, 'ar')).toMatch(/^[\u0600-\u06FF]+$/);
    }
  });

  it('returns null for other locales', () => {
    for (const locale of ['fr', 'EN', 'ar-EG', '', null, 1]) {
      expect(getBirthMonthName(born('01'), locale)).toBeNull();
    }
  });

  it('returns null for invalid IDs', () => {
    expect(getBirthMonthName('invalid')).toBeNull();
    expect(getBirthMonthName('', 'ar')).toBeNull();
    expect(getBirthMonthName('29913150101234')).toBeNull(); // month 13
  });
});
