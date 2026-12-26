export function formatINR(paise) {
  const rupees = paise / 100;
  const formatter = new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
    minimumFractionDigits: 0,
    maximumFractionDigits: 2,
  });
  return formatter.format(rupees);
}

export function formatPct(units, totalUnits) {
  return ((units / totalUnits) * 100).toFixed(2) + '%';
}
