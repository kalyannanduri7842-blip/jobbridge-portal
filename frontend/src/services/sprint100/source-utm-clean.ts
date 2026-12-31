/**
 * Powers accurate recruitment channel ROI charts.
 */
export function classifySourceUtmClean(recordId: string, observed: number) {
  if (!recordId.trim() || !Number.isFinite(observed) || observed < 0) {
    throw new Error('Invalid source_utm_clean observation');
  }
  const pct = Number(((observed / Math.max(1, 100)) * 100).toFixed(2));
  const severity =
    observed > 100 ? 'BREACH' : observed < 98 ? 'BELOW_FLOOR' : observed >= 99.5 ? 'WATCH' : 'HEALTHY';
  return { recordId: recordId.trim(), utilizationPct: pct, severity };
}
