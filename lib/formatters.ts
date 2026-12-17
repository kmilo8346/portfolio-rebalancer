import Decimal from 'decimal.js';

export function formatCurrency(amount: number): string {
  return `$${amount.toLocaleString('en-US', {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  })}`;
}

export function formatPercent(value: Decimal | number): string {
  return `${new Decimal(value).toFixed(2)}%`;
}
