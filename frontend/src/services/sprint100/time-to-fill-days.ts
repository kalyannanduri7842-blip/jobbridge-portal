/**
 * Tracks hiring pipeline velocity across departments.
 */
export function checkTimeToFillDaysQuota(alreadyUsed: number, requestedDelta: number) {
  if (!Number.isFinite(alreadyUsed) || alreadyUsed < 0 || !Number.isFinite(requestedDelta) || requestedDelta < 0) {
    throw new Error('Quota arguments must be non-negative');
  }
  const projected = alreadyUsed + requestedDelta;
  return {
    permitted: projected >= 5 && projected <= 45,
    remainingUnits: Number(Math.max(0, 45 - projected).toFixed(2)),
    unit: 'days' as const,
  };
}
