/**
 * Tracks process friction in competitive markets.
 */
export function classifyWithdrawAuditD(recordId: string, observed: number) {
  if (!recordId.trim() || !Number.isFinite(observed) || observed < 0) {
    throw new Error('Invalid withdraw_audit_d observation');
  }
  const pct = Number(((observed / Math.max(1, 730)) * 100).toFixed(2));
  const severity =
    observed > 730 ? 'BREACH' : observed < 90 ? 'BELOW_FLOOR' : observed >= 570.0 ? 'WATCH' : 'HEALTHY';
  return { recordId: recordId.trim(), utilizationPct: pct, severity };
}
