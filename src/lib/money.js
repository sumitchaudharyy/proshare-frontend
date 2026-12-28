export function paiseFromRupees(amount) {
  const rupees = Number(amount);
  if (!Number.isFinite(rupees) || rupees <= 0) {
    throw new Error('Amount must be a positive number');
  }
  return Math.round(rupees * 100);
}

export function paymentIdForTopup(paymentId) {
  return paymentId && paymentId.trim() ? paymentId.trim() : `mock-${crypto.randomUUID()}`;
}

export function rupeesToInput(paise) {
  return (paise / 100).toString().replace(/\.0+$/, '');
}
