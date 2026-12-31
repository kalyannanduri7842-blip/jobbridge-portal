export interface TakehomeHoursCapInput {
  readonly entityId: string;
  readonly measured: number;
  readonly adjustmentPct?: number;
}

/**
 * Respects candidate time fairly during hiring.
 */
export function assessTakehomeHoursCap(input: TakehomeHoursCapInput) {
  if (!input.entityId.trim()) throw new Error('entityId is required');
  const adj = input.adjustmentPct ?? 0;
  if (!Number.isFinite(input.measured) || input.measured < 0 || adj < -50) {
    throw new Error('Invalid takehome_hours_cap input');
  }
  const measured = Number((input.measured * (1 + adj / 100)).toFixed(2));
  return {
    entityId: input.entityId.trim(),
    measured,
    compliant: measured >= 1 && measured <= 4,
    headroom: Number((4 - measured).toFixed(2)),
    unit: 'hours' as const,
  };
}
