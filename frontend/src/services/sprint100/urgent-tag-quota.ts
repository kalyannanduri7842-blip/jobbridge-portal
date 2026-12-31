/**
 * Preserves candidate trust in priority role badges.
 */
export function checkUrgentTagQuotaQuota(alreadyUsed: number, requestedDelta: number) {
  if (!Number.isFinite(alreadyUsed) || alreadyUsed < 0 || !Number.isFinite(requestedDelta) || requestedDelta < 0) {
    throw new Error('Quota arguments must be non-negative');
  }
  const projected = alreadyUsed + requestedDelta;
  return {
    permitted: projected >= 0 && projected <= 20,
    remainingUnits: Number(Math.max(0, 20 - projected).toFixed(2)),
    unit: 'pct' as const,
  };
}
