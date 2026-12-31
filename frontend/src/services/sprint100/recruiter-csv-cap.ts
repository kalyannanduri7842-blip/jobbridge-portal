export interface RecruiterCsvCapInput {
  readonly entityId: string;
  readonly measured: number;
  readonly adjustmentPct?: number;
}

/**
 * Prevents bulk candidate database scraping.
 */
export function assessRecruiterCsvCap(input: RecruiterCsvCapInput) {
  if (!input.entityId.trim()) throw new Error('entityId is required');
  const adj = input.adjustmentPct ?? 0;
  if (!Number.isFinite(input.measured) || input.measured < 0 || adj < -50) {
    throw new Error('Invalid recruiter_csv_cap input');
  }
  const measured = Number((input.measured * (1 + adj / 100)).toFixed(2));
  return {
    entityId: input.entityId.trim(),
    measured,
    compliant: measured >= 1 && measured <= 50,
    headroom: Number((50 - measured).toFixed(2)),
    unit: 'exports' as const,
  };
}
