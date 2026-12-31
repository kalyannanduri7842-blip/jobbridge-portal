/**
 * Avoids jarring instant rejections minutes after apply.
 */
export function checkAutoRejectDelayQuota(alreadyUsed: number, requestedDelta: number) {
  if (!Number.isFinite(alreadyUsed) || alreadyUsed < 0 || !Number.isFinite(requestedDelta) || requestedDelta < 0) {
    throw new Error('Quota arguments must be non-negative');
  }
  const projected = alreadyUsed + requestedDelta;
  return {
    permitted: projected >= 24 && projected <= 168,
    remainingUnits: Number(Math.max(0, 168 - projected).toFixed(2)),
    unit: 'hours' as const,
  };
}
