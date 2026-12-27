import { describe, expect, it } from 'vitest';
import { getBirthSeason } from '../src/index.js';

// Fabricated IDs only: century digit, YYMMDD birth date, governorate 01 and made-up digits.
const born = (mm: string) => `299${mm}150101234`;

describe('getBirthSeason', () => {
  it('returns winter for December, January and February', () => {
    expect(getBirthSeason(born('12'))).toBe('winter');
    expect(getBirthSeason(born('01'))).toBe('winter');
    expect(getBirthSeason(born('02'))).toBe('winter');
  });

  it('returns spring for March to May', () => {
    for (const mm of ['03', '04', '05']) expect(getBirthSeason(born(mm))).toBe('spring');
  });

  it('returns summer for June to August', () => {
    for (const mm of ['06', '07', '08']) expect(getBirthSeason(born(mm))).toBe('summer');
  });

  it('returns autumn for September to November', () => {
    for (const mm of ['09', '10', '11']) expect(getBirthSeason(born(mm))).toBe('autumn');
  });

  it('returns null for invalid IDs', () => {
    expect(getBirthSeason('invalid')).toBeNull();
    expect(getBirthSeason('')).toBeNull();
    expect(getBirthSeason('29913150101234')).toBeNull(); // month 13
  });
});
