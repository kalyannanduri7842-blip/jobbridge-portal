/**
 * Enforces SaaS self-serve tier boundaries cleanly.
 */
export function classifyActiveReqsCap(recordId: string, observed: number) {
  if (!recordId.trim() || !Number.isFinite(observed) || observed < 0) {
    throw new Error('Invalid active_reqs_cap observation');
  }
  const pct = Number(((observed / Math.max(1, 5)) * 100).toFixed(2));
  const severity =
    observed > 5 ? 'BREACH' : observed < 1 ? 'BELOW_FLOOR' : observed >= 4.0 ? 'WATCH' : 'HEALTHY';
  return { recordId: recordId.trim(), utilizationPct: pct, severity };
}
