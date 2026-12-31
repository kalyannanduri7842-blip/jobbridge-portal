/**
 * Reduces early offer declines caused by long commutes.
 */
export function classifyLocationCommuteKm(recordId: string, observed: number) {
  if (!recordId.trim() || !Number.isFinite(observed) || observed < 0) {
    throw new Error('Invalid location_commute_km observation');
  }
  const pct = Number(((observed / Math.max(1, 45)) * 100).toFixed(2));
  const severity =
    observed > 45 ? 'BREACH' : observed < 0 ? 'BELOW_FLOOR' : observed >= 33.75 ? 'WATCH' : 'HEALTHY';
  return { recordId: recordId.trim(), utilizationPct: pct, severity };
}
