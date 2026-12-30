export function canSubmitJobApplication(applyEpochsSec: readonly number[], nowSec: number, maxPerHour = 15): boolean {
  if (maxPerHour <= 0) throw new Error('maxPerHour must be positive');
  const cutoff = nowSec - 3600;
  return applyEpochsSec.filter((t) => t > cutoff && t <= nowSec).length < maxPerHour;
}
