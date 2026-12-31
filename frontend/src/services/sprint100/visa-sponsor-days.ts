/**
 * Flags urgent immigration renewal timelines early.
 */
export function checkVisaSponsorDaysQuota(alreadyUsed: number, requestedDelta: number) {
  if (!Number.isFinite(alreadyUsed) || alreadyUsed < 0 || !Number.isFinite(requestedDelta) || requestedDelta < 0) {
    throw new Error('Quota arguments must be non-negative');
  }
  const projected = alreadyUsed + requestedDelta;
  return {
    permitted: projected >= 90 && projected <= 1825,
    remainingUnits: Number(Math.max(0, 1825 - projected).toFixed(2)),
    unit: 'days' as const,
  };
}
