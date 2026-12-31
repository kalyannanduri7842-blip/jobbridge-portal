/**
 * Satisfies EEOC / GDPR hiring compliance audits.
 */
export function classifyAuditRetentionD(recordId: string, observed: number) {
  if (!recordId.trim() || !Number.isFinite(observed) || observed < 0) {
    throw new Error('Invalid audit_retention_d observation');
  }
  const pct = Number(((observed / Math.max(1, 3650)) * 100).toFixed(2));
  const severity =
    observed > 3650 ? 'BREACH' : observed < 730 ? 'BELOW_FLOOR' : observed >= 2920.0 ? 'WATCH' : 'HEALTHY';
  return { recordId: recordId.trim(), utilizationPct: pct, severity };
}
