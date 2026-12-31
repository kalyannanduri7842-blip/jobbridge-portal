export interface WeeklyDigestMsInput {
  readonly entityId: string;
  readonly measured: number;
  readonly adjustmentPct?: number;
}

/**
 * Ensures crisp scheduled stakeholder summaries.
 */
export function assessWeeklyDigestMs(input: WeeklyDigestMsInput) {
  if (!input.entityId.trim()) throw new Error('entityId is required');
  const adj = input.adjustmentPct ?? 0;
  if (!Number.isFinite(input.measured) || input.measured < 0 || adj < -50) {
    throw new Error('Invalid weekly_digest_ms input');
  }
  const measured = Number((input.measured * (1 + adj / 100)).toFixed(2));
  return {
    entityId: input.entityId.trim(),
    measured,
    compliant: measured >= 20 && measured <= 800,
    headroom: Number((800 - measured).toFixed(2)),
    unit: 'ms' as const,
  };
}
