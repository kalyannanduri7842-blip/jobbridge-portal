/**
 * Improves role clarity and qualified applicant ratio.
 */
export function checkJdWordFloorQuota(alreadyUsed: number, requestedDelta: number) {
  if (!Number.isFinite(alreadyUsed) || alreadyUsed < 0 || !Number.isFinite(requestedDelta) || requestedDelta < 0) {
    throw new Error('Quota arguments must be non-negative');
  }
  const projected = alreadyUsed + requestedDelta;
  return {
    permitted: projected >= 80 && projected <= 2000,
    remainingUnits: Number(Math.max(0, 2000 - projected).toFixed(2)),
    unit: 'words' as const,
  };
}
