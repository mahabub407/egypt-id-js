import { describe, expect, it } from 'vitest';
import { EGYPT_GOVERNORATES, getGovernorateRegion, isValidEgyptId } from '../src/index.js';

// Fabricated IDs only: century digit, YYMMDD birth date 1999-01-15, a governorate code and made-up digits.
const idFor = (code: string) => `2990115${code}01234`;

describe('getGovernorateRegion', () => {
  it('returns the region for one governorate in each region', () => {
    expect(getGovernorateRegion(idFor('01'))).toBe('greater-cairo'); // Cairo
    expect(getGovernorateRegion(idFor('12'))).toBe('delta'); // Dakahlia
    expect(getGovernorateRegion(idFor('25'))).toBe('upper-egypt'); // Assiut
    expect(getGovernorateRegion(idFor('19'))).toBe('canal'); // Ismailia
    expect(getGovernorateRegion(idFor('33'))).toBe('frontier'); // Matrouh
  });

  it('follows the documented table for every governorate', () => {
    const expected: Record<string, string> = {
      '01': 'greater-cairo', '21': 'greater-cairo', '14': 'greater-cairo',
      '02': 'delta', '11': 'delta', '12': 'delta', '13': 'delta', '15': 'delta', '16': 'delta', '17': 'delta', '18': 'delta',
      '03': 'canal', '04': 'canal', '19': 'canal',
      '22': 'upper-egypt', '23': 'upper-egypt', '24': 'upper-egypt', '25': 'upper-egypt',
      '26': 'upper-egypt', '27': 'upper-egypt', '28': 'upper-egypt', '29': 'upper-egypt',
      '31': 'frontier', '32': 'frontier', '33': 'frontier', '34': 'frontier', '35': 'frontier',
    };
    for (const [code, region] of Object.entries(expected)) {
      expect(isValidEgyptId(idFor(code)), code).toBe(true);
      expect(getGovernorateRegion(idFor(code)), code).toBe(region);
    }
    // Every governorate in the table has a region, except 88 (outside Egypt).
    expect(Object.keys(EGYPT_GOVERNORATES).filter((c) => c !== '88').sort()).toEqual(Object.keys(expected).sort());
  });

  it('returns null for code 88 (born outside Egypt)', () => {
    expect(isValidEgyptId(idFor('88'))).toBe(true);
    expect(getGovernorateRegion(idFor('88'))).toBeNull();
  });

  it('returns null for invalid IDs and unknown codes without throwing', () => {
    expect(getGovernorateRegion('invalid')).toBeNull();
    expect(getGovernorateRegion('')).toBeNull();
    expect(getGovernorateRegion(idFor('99'))).toBeNull(); // unknown governorate code
    expect(getGovernorateRegion('30002300101234')).toBeNull(); // invalid date 2000-02-30
    expect(getGovernorateRegion(null as unknown as string)).toBeNull();
  });

  it('reads Arabic-Indic digits like the other helpers', () => {
    expect(getGovernorateRegion('٢٩٩٠١١٥٠١٠١٢٣٤')).toBe('greater-cairo');
  });
});
