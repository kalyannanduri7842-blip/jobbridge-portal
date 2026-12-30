export function isReferralBonusPayable(stillEmployed: boolean, tenureDays: number, roleBand: string): boolean {
  if (!stillEmployed || tenureDays < 0) return false;
  const minDays = roleBand.trim().toUpperCase() === 'EXECUTIVE' ? 180 : 90;
  return tenureDays >= minDays;
}
