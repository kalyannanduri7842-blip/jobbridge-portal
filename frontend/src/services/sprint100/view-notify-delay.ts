export interface ViewNotifyDelayInput {
  readonly entityId: string;
  readonly measured: number;
  readonly adjustmentPct?: number;
}

/**
 * Provides engagement signals without ping storms.
 */
export function assessViewNotifyDelay(input: ViewNotifyDelayInput) {
  if (!input.entityId.trim()) throw new Error('entityId is required');
  const adj = input.adjustmentPct ?? 0;
  if (!Number.isFinite(input.measured) || input.measured < 0 || adj < -50) {
    throw new Error('Invalid view_notify_delay input');
  }
  const measured = Number((input.measured * (1 + adj / 100)).toFixed(2));
  return {
    entityId: input.entityId.trim(),
    measured,
    compliant: measured >= 6 && measured <= 48,
    headroom: Number((48 - measured).toFixed(2)),
    unit: 'hours' as const,
  };
}
