export interface BgcClearLeadDInput {
  readonly entityId: string;
  readonly measured: number;
  readonly adjustmentPct?: number;
}

/**
 * Avoids delayed Day-1 laptop & email provisioning.
 */
export function assessBgcClearLeadD(input: BgcClearLeadDInput) {
  if (!input.entityId.trim()) throw new Error('entityId is required');
  const adj = input.adjustmentPct ?? 0;
  if (!Number.isFinite(input.measured) || input.measured < 0 || adj < -50) {
    throw new Error('Invalid bgc_clear_lead_d input');
  }
  const measured = Number((input.measured * (1 + adj / 100)).toFixed(2));
  return {
    entityId: input.entityId.trim(),
    measured,
    compliant: measured >= 7 && measured <= 45,
    headroom: Number((45 - measured).toFixed(2)),
    unit: 'days' as const,
  };
}
