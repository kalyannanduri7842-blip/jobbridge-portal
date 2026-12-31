/**
 * Limits exposure window if browser token leaks.
 */
export function checkJwtAccessMinsQuota(alreadyUsed: number, requestedDelta: number) {
  if (!Number.isFinite(alreadyUsed) || alreadyUsed < 0 || !Number.isFinite(requestedDelta) || requestedDelta < 0) {
    throw new Error('Quota arguments must be non-negative');
  }
  const projected = alreadyUsed + requestedDelta;
  return {
    permitted: projected >= 5 && projected <= 30,
    remainingUnits: Number(Math.max(0, 30 - projected).toFixed(2)),
    unit: 'minutes' as const,
  };
}
