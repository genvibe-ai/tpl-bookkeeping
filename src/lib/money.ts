/**
 * Writes an amount the way a ledger does: two decimals, thousands grouped,
 * a plus for money in and a true minus sign (−) for money out.
 */
export function ledgerAmount(value: number, locale: string, signed = true) {
  const text = new Intl.NumberFormat(locale, { minimumFractionDigits: 2, maximumFractionDigits: 2 }).format(
    Math.abs(value),
  );
  if (!signed || value === 0) return text;
  return `${value > 0 ? "+" : "−"}${text}`;
}
