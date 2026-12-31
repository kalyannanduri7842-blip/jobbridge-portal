/**
 * Maintains fair transparent published pay equity bands.
 */
export function classifySalaryParityPct(recordId: string, observed: number) {
  if (!recordId.trim() || !Number.isFinite(observed) || observed < 0) {
    throw new Error('Invalid salary_parity_pct observation');
  }
  const pct = Number(((observed / Math.max(1, 35)) * 100).toFixed(2));
  const severity =
    observed > 35 ? 'BREACH' : observed < 5 ? 'BELOW_FLOOR' : observed >= 27.5 ? 'WATCH' : 'HEALTHY';
  return { recordId: recordId.trim(), utilizationPct: pct, severity };
}
