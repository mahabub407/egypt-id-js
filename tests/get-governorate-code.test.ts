import { describe, expect, it } from 'vitest';
import { getGovernorate, getGovernorateCode } from '../src/index.js';

// Fabricated IDs only: century digit, YYMMDD birth date, governorate code and made-up digits.
describe('getGovernorateCode', () => {
  it('returns the two-digit code as a string, with its leading zero', () => {
    expect(getGovernorateCode('29901150101234')).toBe('01'); // Cairo
    expect(getGovernorateCode('29901151801234')).toBe('18'); // Beheira
    expect(getGovernorateCode('29901158801234')).toBe('88'); // outside Egypt
  });

  it('gives a code that getGovernorate knows', () => {
    expect(getGovernorate(getGovernorateCode('29901150101234')!)).toEqual({ ar: 'القاهرة', en: 'Cairo' });
  });

  it('reads an ID written with Arabic-Indic digits or spaces', () => {
    expect(getGovernorateCode('٢٩٩٠١١٥٠١٠١٢٣٤')).toBe('01');
    expect(getGovernorateCode('2 990115 01 01234')).toBe('01');
  });

  it('returns null for invalid IDs, an unknown governorate included', () => {
    expect(getGovernorateCode('invalid')).toBeNull();
    expect(getGovernorateCode('')).toBeNull();
    expect(getGovernorateCode('29901159901234')).toBeNull(); // no governorate 99
  });
});
