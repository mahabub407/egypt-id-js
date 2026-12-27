import { describe, expect, it } from 'vitest';
import { getGender, isMale } from '../src/index.js';

// Fabricated IDs only. The 13th digit gives the gender: odd for male, even for female.
describe('isMale', () => {
  it('returns true for an odd gender digit and false for an even one', () => {
    expect(isMale('29901150101234')).toBe(true);
    expect(isMale('29901150101294')).toBe(true);
    expect(isMale('29901150101244')).toBe(false);
    expect(isMale('29901150101204')).toBe(false); // 0 is even
  });

  it('agrees with getGender', () => {
    for (const id of ['29901150101234', '29901150101244', '30002290101274']) {
      expect(isMale(id)).toBe(getGender(id) === 'male');
    }
  });

  it('returns null for invalid IDs', () => {
    expect(isMale('invalid')).toBeNull();
    expect(isMale('')).toBeNull();
    expect(isMale('29902300101234')).toBeNull(); // 30 February
  });
});
