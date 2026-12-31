/**
 * Prevents keyword stuffing on candidate profiles.
 */
export function checkSkillTagQuotaQuota(alreadyUsed: number, requestedDelta: number) {
  if (!Number.isFinite(alreadyUsed) || alreadyUsed < 0 || !Number.isFinite(requestedDelta) || requestedDelta < 0) {
    throw new Error('Quota arguments must be non-negative');
  }
  const projected = alreadyUsed + requestedDelta;
  return {
    permitted: projected >= 3 && projected <= 25,
    remainingUnits: Number(Math.max(0, 25 - projected).toFixed(2)),
    unit: 'tags' as const,
  };
}
