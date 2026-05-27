const currencyFormatter = new Intl.NumberFormat('en-IN', {
  style: 'currency',
  currency: 'INR',
  maximumFractionDigits: 2,
});

const numberFormatter = new Intl.NumberFormat('en-IN', {
  maximumFractionDigits: 8,
});

export function formatCurrency(value: number) {
  if (Math.abs(value) < 0.005) return '₹0.00';
  return currencyFormatter.format(value);
}

export function formatToken(value: number) {
  if (value === 0) return '0';
  if (Math.abs(value) < 0.000001) return value.toExponential(2);
  return numberFormatter.format(value);
}
