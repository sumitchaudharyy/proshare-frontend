import { paiseFromRupees } from './money';

/** Defaults a draft form field to undefined when blank. */
function optNumber(value) {
  if (value === undefined || value === null || String(value).trim() === '') return undefined;
  return Number(value);
}

/**
 * Builds a backend PropertyRequest from the broker draft form. Valuation is
 * entered in rupees and converted to integer paise; images are comma-separated
 * URLs. Throws on the fields the server requires (title, city, type, valuation,
 * total units).
 */
export function buildPropertyPayload(form) {
  const title = String(form.title || '').trim();
  const city = String(form.city || '').trim();
  const type = String(form.type || '').trim();
  if (!title) throw new Error('Title is required');
  if (!city) throw new Error('City is required');
  if (!type) throw new Error('Type is required');

  let valuation;
  try {
    valuation = paiseFromRupees(form.valuation); // throws if invalid
  } catch {
    throw new Error('Valuation must be a positive number of rupees');
  }
  const totalUnits = optNumber(form.totalUnits);
  if (!totalUnits || !Number.isInteger(totalUnits) || totalUnits <= 0) {
    throw new Error('Total units must be a positive whole number');
  }

  const minUnits = optNumber(form.minUnits) || 1;
  const maxUnitsPerInvestor = optNumber(form.maxUnitsPerInvestor);
  const areaSqft = optNumber(form.areaSqft);
  const expectedAppreciationPct = optNumber(form.expectedAppreciationPct);
  const rentalYieldPct = optNumber(form.rentalYieldPct);
  const holdingPeriodMonths = optNumber(form.holdingPeriodMonths);

  const images = String(form.images || '')
    .split(',')
    .map((u) => u.trim())
    .filter(Boolean)
    .map((url) => ({ url, name: url.split('/').pop() || 'image' }));

  return {
    title,
    description: String(form.description || '').trim(),
    type,
    address: String(form.address || '').trim(),
    city,
    state: String(form.state || '').trim(),
    pincode: String(form.pincode || '').trim(),
    areaSqft,
    valuation,
    totalUnits,
    minUnits,
    maxUnitsPerInvestor,
    expectedAppreciationPct,
    rentalYieldPct,
    holdingPeriodMonths,
    images,
  };
}
