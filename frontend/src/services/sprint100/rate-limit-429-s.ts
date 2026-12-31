/**
 * Stabilizes search endpoints under crawler spikes.
 */
export function classifyRateLimit429S(recordId: string, observed: number) {
  if (!recordId.trim() || !Number.isFinite(observed) || observed < 0) {
    throw new Error('Invalid rate_limit_429_s observation');
  }
  const pct = Number(((observed / Math.max(1, 120)) * 100).toFixed(2));
  const severity =
    observed > 120 ? 'BREACH' : observed < 15 ? 'BELOW_FLOOR' : observed >= 93.75 ? 'WATCH' : 'HEALTHY';
  return { recordId: recordId.trim(), utilizationPct: pct, severity };
}
