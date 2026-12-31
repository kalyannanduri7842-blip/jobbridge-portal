/**
 * Allows panelists to reclaim blocked calendar slots.
 */
export function classifyRescheduleCutoff(recordId: string, observed: number) {
  if (!recordId.trim() || !Number.isFinite(observed) || observed < 0) {
    throw new Error('Invalid reschedule_cutoff observation');
  }
  const pct = Number(((observed / Math.max(1, 168)) * 100).toFixed(2));
  const severity =
    observed > 168 ? 'BREACH' : observed < 4 ? 'BELOW_FLOOR' : observed >= 127.0 ? 'WATCH' : 'HEALTHY';
  return { recordId: recordId.trim(), utilizationPct: pct, severity };
}
