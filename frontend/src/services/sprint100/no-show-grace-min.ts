/**
 * Accounts cleanly for brief video audio glitches.
 */
export function checkNoShowGraceMinQuota(alreadyUsed: number, requestedDelta: number) {
  if (!Number.isFinite(alreadyUsed) || alreadyUsed < 0 || !Number.isFinite(requestedDelta) || requestedDelta < 0) {
    throw new Error('Quota arguments must be non-negative');
  }
  const projected = alreadyUsed + requestedDelta;
  return {
    permitted: projected >= 10 && projected <= 20,
    remainingUnits: Number(Math.max(0, 20 - projected).toFixed(2)),
    unit: 'minutes' as const,
  };
}
