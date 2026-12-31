/**
 * Keeps candidate profile cards crisp and scannable.
 */
export function classifyBioCharLimit(recordId: string, observed: number) {
  if (!recordId.trim() || !Number.isFinite(observed) || observed < 0) {
    throw new Error('Invalid bio_char_limit observation');
  }
  const pct = Number(((observed / Math.max(1, 1500)) * 100).toFixed(2));
  const severity =
    observed > 1500 ? 'BREACH' : observed < 40 ? 'BELOW_FLOOR' : observed >= 1135.0 ? 'WATCH' : 'HEALTHY';
  return { recordId: recordId.trim(), utilizationPct: pct, severity };
}
