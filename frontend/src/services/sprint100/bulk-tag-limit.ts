export interface BulkTagLimitInput {
  readonly entityId: string;
  readonly measured: number;
  readonly adjustmentPct?: number;
}

/**
 * Prevents accidental mass-rejection clicks.
 */
export function assessBulkTagLimit(input: BulkTagLimitInput) {
  if (!input.entityId.trim()) throw new Error('entityId is required');
  const adj = input.adjustmentPct ?? 0;
  if (!Number.isFinite(input.measured) || input.measured < 0 || adj < -50) {
    throw new Error('Invalid bulk_tag_limit input');
  }
  const measured = Number((input.measured * (1 + adj / 100)).toFixed(2));
  return {
    entityId: input.entityId.trim(),
    measured,
    compliant: measured >= 1 && measured <= 200,
    headroom: Number((200 - measured).toFixed(2)),
    unit: 'records' as const,
  };
}
