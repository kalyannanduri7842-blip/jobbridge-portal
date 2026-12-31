export interface SigningWindowDInput {
  readonly entityId: string;
  readonly measured: number;
  readonly adjustmentPct?: number;
}

/**
 * Gives candidates fair time without exploding offers.
 */
export function assessSigningWindowD(input: SigningWindowDInput) {
  if (!input.entityId.trim()) throw new Error('entityId is required');
  const adj = input.adjustmentPct ?? 0;
  if (!Number.isFinite(input.measured) || input.measured < 0 || adj < -50) {
    throw new Error('Invalid signing_window_d input');
  }
  const measured = Number((input.measured * (1 + adj / 100)).toFixed(2));
  return {
    entityId: input.entityId.trim(),
    measured,
    compliant: measured >= 5 && measured <= 14,
    headroom: Number((14 - measured).toFixed(2)),
    unit: 'days' as const,
  };
}
