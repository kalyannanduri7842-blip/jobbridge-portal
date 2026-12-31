/**
 * Maintains respectful candidate scheduling SLAs.
 */
export function classifyCancelRecoveryH(recordId: string, observed: number) {
  if (!recordId.trim() || !Number.isFinite(observed) || observed < 0) {
    throw new Error('Invalid cancel_recovery_h observation');
  }
  const pct = Number(((observed / Math.max(1, 48)) * 100).toFixed(2));
  const severity =
    observed > 48 ? 'BREACH' : observed < 1 ? 'BELOW_FLOOR' : observed >= 36.25 ? 'WATCH' : 'HEALTHY';
  return { recordId: recordId.trim(), utilizationPct: pct, severity };
}
