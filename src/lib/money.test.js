import { describe, it, expect } from 'vitest';
import { paiseFromRupees, paymentIdForTopup, rupeesToInput } from './money';

describe('paiseFromRupees', () => {
  it('converts whole rupees to paise', () => {
    expect(paiseFromRupees(5000)).toBe(500000);
  });

  it('converts decimal rupees by rounding to whole paise', () => {
    expect(paiseFromRupees(10.55)).toBe(1055);
  });

  it('accepts a numeric string', () => {
    expect(paiseFromRupees('100')).toBe(10000);
  });

  it('throws for zero', () => {
    expect(() => paiseFromRupees(0)).toThrow(/positive/i);
  });

  it('throws for negative amounts', () => {
    expect(() => paiseFromRupees(-5)).toThrow(/positive/i);
  });

  it('throws for non-numeric input', () => {
    expect(() => paiseFromRupees('abc')).toThrow(/positive/i);
    expect(() => paiseFromRupees('')).toThrow(/positive/i);
    expect(() => paiseFromRupees(NaN)).toThrow(/positive/i);
  });
});

describe('paymentIdForTopup', () => {
  it('uses the provided payment id when present', () => {
    expect(paymentIdForTopup('pay-123')).toBe('pay-123');
  });

  it('trims whitespace from the provided payment id', () => {
    expect(paymentIdForTopup('  pay-123  ')).toBe('pay-123');
  });

  it('generates a mock id when missing', () => {
    const id = paymentIdForTopup('');
    expect(id).toMatch(/^mock-/);
  });

  it('generates a unique id each call when missing', () => {
    expect(paymentIdForTopup()).not.toBe(paymentIdForTopup());
  });
});

describe('rupeesToInput', () => {
  it('formats paise as a rupee input value', () => {
    expect(rupeesToInput(1055)).toBe('10.55');
  });

  it('drops trailing zeros from whole rupees', () => {
    expect(rupeesToInput(500000)).toBe('5000');
  });
});
