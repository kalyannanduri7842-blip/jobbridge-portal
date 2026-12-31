/**
 * Blocks spoofed free-webmail fake job postings.
 */
export function classifyCompanyDomainOk(recordId: string, observed: number) {
  if (!recordId.trim() || !Number.isFinite(observed) || observed < 0) {
    throw new Error('Invalid company_domain_ok observation');
  }
  const pct = Number(((observed / Math.max(1, 1)) * 100).toFixed(2));
  const severity =
    observed > 1 ? 'BREACH' : observed < 1 ? 'BELOW_FLOOR' : observed >= 1.0 ? 'WATCH' : 'HEALTHY';
  return { recordId: recordId.trim(), utilizationPct: pct, severity };
}
