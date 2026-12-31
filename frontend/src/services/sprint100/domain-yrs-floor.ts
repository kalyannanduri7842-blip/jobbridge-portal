export interface DomainYrsFloorInput {
  readonly entityId: string;
  readonly measured: number;
  readonly adjustmentPct?: number;
}

/**
 * Filters mid-level sector specialization cleanly.
 */
export function assessDomainYrsFloor(input: DomainYrsFloorInput) {
  if (!input.entityId.trim()) throw new Error('entityId is required');
  const adj = input.adjustmentPct ?? 0;
  if (!Number.isFinite(input.measured) || input.measured < 0 || adj < -50) {
    throw new Error('Invalid domain_yrs_floor input');
  }
  const measured = Number((input.measured * (1 + adj / 100)).toFixed(2));
  return {
    entityId: input.entityId.trim(),
    measured,
    compliant: measured >= 2 && measured <= 40,
    headroom: Number((40 - measured).toFixed(2)),
    unit: 'years' as const,
  };
}
