/**
 * Sustains instant interactive board filtering.
 */
export function classifySearchP95Ms(recordId: string, observed: number) {
  if (!recordId.trim() || !Number.isFinite(observed) || observed < 0) {
    throw new Error('Invalid search_p95_ms observation');
  }
  const pct = Number(((observed / Math.max(1, 180)) * 100).toFixed(2));
  const severity =
    observed > 180 ? 'BREACH' : observed < 5 ? 'BELOW_FLOOR' : observed >= 136.25 ? 'WATCH' : 'HEALTHY';
  return { recordId: recordId.trim(), utilizationPct: pct, severity };
}
