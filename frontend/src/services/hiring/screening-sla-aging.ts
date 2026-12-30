export function classifyScreeningAging(daysInAppliedStage: number): 'FRESH' | 'DUE_SOON' | 'SLA_BREACHED' {
  if (daysInAppliedStage < 0) throw new Error('Days must be non-negative');
  if (daysInAppliedStage > 7) return 'SLA_BREACHED';
  if (daysInAppliedStage >= 5) return 'DUE_SOON';
  return 'FRESH';
}
