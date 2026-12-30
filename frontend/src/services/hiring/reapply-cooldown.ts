export function checkReapplyCooldown(daysSinceRejection: number, cooldownDays = 90) {
  if (daysSinceRejection < 0 || cooldownDays < 0) throw new Error('Days must be non-negative');
  return daysSinceRejection >= cooldownDays
    ? { eligible: true, daysRemaining: 0 }
    : { eligible: false, daysRemaining: cooldownDays - daysSinceRejection };
}
