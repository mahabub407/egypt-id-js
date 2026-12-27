import { describe, expect, it } from 'vitest';
import { getZodiacSign } from '../src/index.js';

// Fabricated IDs only: century digit, YYMMDD birth date, governorate 01 and made-up digits.
const born = (mmdd: string) => `299${mmdd}0101234`;

describe('getZodiacSign', () => {
  it('returns the sign on the first and last day of each one', () => {
    const signs: Array<[first: string, last: string, sign: string]> = [
      ['0120', '0218', 'Aquarius'],
      ['0219', '0320', 'Pisces'],
      ['0321', '0419', 'Aries'],
      ['0420', '0520', 'Taurus'],
      ['0521', '0620', 'Gemini'],
      ['0621', '0722', 'Cancer'],
      ['0723', '0822', 'Leo'],
      ['0823', '0922', 'Virgo'],
      ['0923', '1022', 'Libra'],
      ['1023', '1121', 'Scorpio'],
      ['1122', '1221', 'Sagittarius'],
    ];
    for (const [first, last, sign] of signs) {
      expect(getZodiacSign(born(first))).toBe(sign);
      expect(getZodiacSign(born(last))).toBe(sign);
    }
  });

  it('wraps Capricorn around the new year', () => {
    expect(getZodiacSign(born('1222'))).toBe('Capricorn');
    expect(getZodiacSign(born('1231'))).toBe('Capricorn');
    expect(getZodiacSign(born('0101'))).toBe('Capricorn');
    expect(getZodiacSign(born('0119'))).toBe('Capricorn');
  });

  it('handles a leap-day birth', () => {
    expect(getZodiacSign('30002290101234')).toBe('Pisces');
  });

  it('returns null for invalid IDs', () => {
    expect(getZodiacSign('invalid')).toBeNull();
    expect(getZodiacSign('')).toBeNull();
    expect(getZodiacSign('29902300101234')).toBeNull(); // 30 February
  });
});
