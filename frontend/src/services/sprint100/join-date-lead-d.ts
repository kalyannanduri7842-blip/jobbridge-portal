/**
 * Supports statutory notice period timelines.
 */
export function checkJoinDateLeadDQuota(alreadyUsed: number, requestedDelta: number) {
  if (!Number.isFinite(alreadyUsed) || alreadyUsed < 0 || !Number.isFinite(requestedDelta) || requestedDelta < 0) {
    throw new Error('Quota arguments must be non-negative');
  }
  const projected = alreadyUsed + requestedDelta;
  return {
    permitted: projected >= 7 && projected <= 120,
    remainingUnits: Number(Math.max(0, 120 - projected).toFixed(2)),
    unit: 'days' as const,
  };
}
