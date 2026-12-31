/**
 * Keeps compensation closure predictable and crisp.
 */
export function classifyRenegotiateLimit(recordId: string, observed: number) {
  if (!recordId.trim() || !Number.isFinite(observed) || observed < 0) {
    throw new Error('Invalid renegotiate_limit observation');
  }
  const pct = Number(((observed / Math.max(1, 2)) * 100).toFixed(2));
  const severity =
    observed > 2 ? 'BREACH' : observed < 0 ? 'BELOW_FLOOR' : observed >= 1.5 ? 'WATCH' : 'HEALTHY';
  return { recordId: recordId.trim(), utilizationPct: pct, severity };
}
