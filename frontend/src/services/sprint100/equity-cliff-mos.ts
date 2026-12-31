/**
 * Validates compensation template consistency.
 */
export function classifyEquityCliffMos(recordId: string, observed: number) {
  if (!recordId.trim() || !Number.isFinite(observed) || observed < 0) {
    throw new Error('Invalid equity_cliff_mos observation');
  }
  const pct = Number(((observed / Math.max(1, 12)) * 100).toFixed(2));
  const severity =
    observed > 12 ? 'BREACH' : observed < 12 ? 'BELOW_FLOOR' : observed >= 12.0 ? 'WATCH' : 'HEALTHY';
  return { recordId: recordId.trim(), utilizationPct: pct, severity };
}
