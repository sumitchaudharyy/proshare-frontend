import { describe, it, expect } from 'vitest';
import { buildPropertyPayload } from './propertyDraft';

const baseForm = {
  title: 'Skyline Villa',
  description: 'A nice villa',
  type: 'VILLA',
  address: '12 MG Road',
  city: 'Bengaluru',
  state: 'Karnataka',
  pincode: '560001',
  areaSqft: '1200',
  valuation: '5000000', // ₹50,000.00
  totalUnits: '100',
  minUnits: '1',
  maxUnitsPerInvestor: '10',
  expectedAppreciationPct: '8',
  rentalYieldPct: '5',
  holdingPeriodMonths: '24',
  images: 'https://example.com/a.jpg, https://example.com/b.jpg, https://example.com/c.jpg',
};

describe('buildPropertyPayload', () => {
  it('builds a full payload from a complete form', () => {
    const payload = buildPropertyPayload(baseForm);
    expect(payload.title).toBe('Skyline Villa');
    expect(payload.type).toBe('VILLA');
    expect(payload.city).toBe('Bengaluru');
    expect(payload.valuation).toBe(500000000); // paise
    expect(payload.totalUnits).toBe(100);
    expect(payload.minUnits).toBe(1);
    expect(payload.maxUnitsPerInvestor).toBe(10);
    expect(payload.areaSqft).toBe(1200);
    expect(payload.holdingPeriodMonths).toBe(24);
    expect(payload.images).toEqual([
      { url: 'https://example.com/a.jpg', name: 'a.jpg' },
      { url: 'https://example.com/b.jpg', name: 'b.jpg' },
      { url: 'https://example.com/c.jpg', name: 'c.jpg' },
    ]);
  });

  it('defaults minUnits to 1 when empty', () => {
    const payload = buildPropertyPayload({ ...baseForm, minUnits: '' });
    expect(payload.minUnits).toBe(1);
  });

  it('throws when title is missing', () => {
    expect(() => buildPropertyPayload({ ...baseForm, title: '' })).toThrow(/title/i);
  });

  it('throws when city is missing', () => {
    expect(() => buildPropertyPayload({ ...baseForm, city: '' })).toThrow(/city/i);
  });

  it('throws when type is missing', () => {
    expect(() => buildPropertyPayload({ ...baseForm, type: '' })).toThrow(/type/i);
  });

  it('throws when valuation is not a positive number', () => {
    expect(() => buildPropertyPayload({ ...baseForm, valuation: 'abc' })).toThrow(/valuation/i);
    expect(() => buildPropertyPayload({ ...baseForm, valuation: '0' })).toThrow(/valuation/i);
  });

  it('throws when totalUnits is not a positive integer', () => {
    expect(() => buildPropertyPayload({ ...baseForm, totalUnits: '' })).toThrow(/total units/i);
    expect(() => buildPropertyPayload({ ...baseForm, totalUnits: 'abc' })).toThrow(/total units/i);
    expect(() => buildPropertyPayload({ ...baseForm, totalUnits: '0' })).toThrow(/total units/i);
  });

  it('parses optional numeric fields when present', () => {
    const payload = buildPropertyPayload({
      ...baseForm,
      expectedAppreciationPct: '12.5',
      rentalYieldPct: '3.2',
      maxUnitsPerInvestor: '5',
      pincode: '560001',
    });
    expect(payload.expectedAppreciationPct).toBe(12.5);
    expect(payload.rentalYieldPct).toBe(3.2);
    expect(payload.maxUnitsPerInvestor).toBe(5);
  });
});
