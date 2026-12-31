export interface StageStaleDaysInput {
  readonly entityId: string;
  readonly measured: number;
  readonly adjustmentPct?: number;
}

/**
 * Protects employer brand responsiveness.
 */
export function assessStageStaleDays(input: StageStaleDaysInput) {
  if (!input.entityId.trim()) throw new Error('entityId is required');
  const adj = input.adjustmentPct ?? 0;
  if (!Number.isFinite(input.measured) || input.measured < 0 || adj < -50) {
    throw new Error('Invalid stage_stale_days input');
  }
  const measured = Number((input.measured * (1 + adj / 100)).toFixed(2));
  return {
    entityId: input.entityId.trim(),
    measured,
    compliant: measured >= 0 && measured <= 10,
    headroom: Number((10 - measured).toFixed(2)),
    unit: 'days' as const,
  };
}
