/**
 * Prevents losing finalists to slow internal approvals.
 */
export function classifyOfferApprovalH(recordId: string, observed: number) {
  if (!recordId.trim() || !Number.isFinite(observed) || observed < 0) {
    throw new Error('Invalid offer_approval_h observation');
  }
  const pct = Number(((observed / Math.max(1, 36)) * 100).toFixed(2));
  const severity =
    observed > 36 ? 'BREACH' : observed < 1 ? 'BELOW_FLOOR' : observed >= 27.25 ? 'WATCH' : 'HEALTHY';
  return { recordId: recordId.trim(), utilizationPct: pct, severity };
}
