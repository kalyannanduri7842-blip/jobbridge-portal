export function calculateWorkdayOverlapHours(teamUtcOffset: number, candUtcOffset: number): number {
  const diff = Math.abs(teamUtcOffset - candUtcOffset);
  return Math.max(0, Number((9 - diff).toFixed(2)));
}
