/**
 * Ensures candidates receive timely final updates.
 */
export function classifyGhostingAlertD(recordId: string, observed: number) {
  if (!recordId.trim() || !Number.isFinite(observed) || observed < 0) {
    throw new Error('Invalid ghosting_alert_d observation');
  }
  const pct = Number(((observed / Math.max(1, 7)) * 100).toFixed(2));
  const severity =
    observed > 7 ? 'BREACH' : observed < 0 ? 'BELOW_FLOOR' : observed >= 5.25 ? 'WATCH' : 'HEALTHY';
  return { recordId: recordId.trim(), utilizationPct: pct, severity };
}
