export interface SponsoredCpcCapInput {
  readonly entityId: string;
  readonly measured: number;
  readonly adjustmentPct?: number;
}

/**
 * Protects employer advertising budgets from overrun.
 */
export function assessSponsoredCpcCap(input: SponsoredCpcCapInput) {
  if (!input.entityId.trim()) throw new Error('entityId is required');
  const adj = input.adjustmentPct ?? 0;
  if (!Number.isFinite(input.measured) || input.measured < 0 || adj < -50) {
    throw new Error('Invalid sponsored_cpc_cap input');
  }
  const measured = Number((input.measured * (1 + adj / 100)).toFixed(2));
  return {
    entityId: input.entityId.trim(),
    measured,
    compliant: measured >= 0 && measured <= 105,
    headroom: Number((105 - measured).toFixed(2)),
    unit: 'pct' as const,
  };
}
