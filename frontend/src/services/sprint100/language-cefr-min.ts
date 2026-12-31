/**
 * Matches role client communication prerequisites.
 */
export function checkLanguageCefrMinQuota(alreadyUsed: number, requestedDelta: number) {
  if (!Number.isFinite(alreadyUsed) || alreadyUsed < 0 || !Number.isFinite(requestedDelta) || requestedDelta < 0) {
    throw new Error('Quota arguments must be non-negative');
  }
  const projected = alreadyUsed + requestedDelta;
  return {
    permitted: projected >= 70 && projected <= 100,
    remainingUnits: Number(Math.max(0, 100 - projected).toFixed(2)),
    unit: 'score' as const,
  };
}
