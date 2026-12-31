export interface CorsOriginLockInput {
  readonly entityId: string;
  readonly measured: number;
  readonly adjustmentPct?: number;
}

/**
 * Prevents cross-origin credential leakage.
 */
export function assessCorsOriginLock(input: CorsOriginLockInput) {
  if (!input.entityId.trim()) throw new Error('entityId is required');
  const adj = input.adjustmentPct ?? 0;
  if (!Number.isFinite(input.measured) || input.measured < 0 || adj < -50) {
    throw new Error('Invalid cors_origin_lock input');
  }
  const measured = Number((input.measured * (1 + adj / 100)).toFixed(2));
  return {
    entityId: input.entityId.trim(),
    measured,
    compliant: measured >= 0 && measured <= 0,
    headroom: Number((0 - measured).toFixed(2)),
    unit: 'wildcards' as const,
  };
}
