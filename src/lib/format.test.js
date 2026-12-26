import { describe, it, expect } from 'vitest';
import { formatINR, formatPct } from './format';

describe('formatINR', () => {
  it('formats paise to an Indian rupee string', () => {
    expect(formatINR(1000000000)).toBe('₹1,00,00,000');
  });

  it('formats zero paise', () => {
    expect(formatINR(0)).toBe('₹0');
  });

  it('formats a small paise value', () => {
    expect(formatINR(12345)).toBe('₹123.45');
  });
});

describe('formatPct', () => {
  it('computes percentage with 2 decimals', () => {
    expect(formatPct(25, 200)).toBe('12.50%');
  });
});
