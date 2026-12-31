/**
 * Accelerates hiring decisions before candidates accept elsewhere.
 */
export function checkFeedbackSlaHoursQuota(alreadyUsed: number, requestedDelta: number) {
  if (!Number.isFinite(alreadyUsed) || alreadyUsed < 0 || !Number.isFinite(requestedDelta) || requestedDelta < 0) {
    throw new Error('Quota arguments must be non-negative');
  }
  const projected = alreadyUsed + requestedDelta;
  return {
    permitted: projected >= 0 && projected <= 24,
    remainingUnits: Number(Math.max(0, 24 - projected).toFixed(2)),
    unit: 'hours' as const,
  };
}
