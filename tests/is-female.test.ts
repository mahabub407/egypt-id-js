import { describe, expect, it } from 'vitest';
import { getGender, isFemale } from '../src/index.js';

// Fabricated IDs only. The 13th digit gives the gender: odd for male, even for female.
describe('isFemale', () => {
  it('returns true for an even gender digit and false for an odd one', () => {
    expect(isFemale('29901150101244')).toBe(true);
    expect(isFemale('29901150101204')).toBe(true); // 0 is even
    expect(isFemale('29901150101234')).toBe(false);
    expect(isFemale('29901150101294')).toBe(false);
  });

  it('agrees with getGender', () => {
    for (const id of ['29901150101244', '29901150101234', '30002290101284']) {
      expect(isFemale(id)).toBe(getGender(id) === 'female');
    }
  });

  it('returns null for invalid IDs', () => {
    expect(isFemale('invalid')).toBeNull();
    expect(isFemale('')).toBeNull();
    expect(isFemale('29902300101244')).toBeNull(); // 30 February
  });
});
