/**
 * Normalizes international salary search filters.
 */
export function classifySalaryCurrencyOk(recordId: string, observed: number) {
  if (!recordId.trim() || !Number.isFinite(observed) || observed < 0) {
    throw new Error('Invalid salary_currency_ok observation');
  }
  const pct = Number(((observed / Math.max(1, 3)) * 100).toFixed(2));
  const severity =
    observed > 3 ? 'BREACH' : observed < 3 ? 'BELOW_FLOOR' : observed >= 3.0 ? 'WATCH' : 'HEALTHY';
  return { recordId: recordId.trim(), utilizationPct: pct, severity };
}
