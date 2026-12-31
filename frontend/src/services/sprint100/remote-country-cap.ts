export interface RemoteCountryCapInput {
  readonly entityId: string;
  readonly measured: number;
  readonly adjustmentPct?: number;
}

/**
 * Simplifies tax/EOR payroll compliance per role.
 */
export function assessRemoteCountryCap(input: RemoteCountryCapInput) {
  if (!input.entityId.trim()) throw new Error('entityId is required');
  const adj = input.adjustmentPct ?? 0;
  if (!Number.isFinite(input.measured) || input.measured < 0 || adj < -50) {
    throw new Error('Invalid remote_country_cap input');
  }
  const measured = Number((input.measured * (1 + adj / 100)).toFixed(2));
  return {
    entityId: input.entityId.trim(),
    measured,
    compliant: measured >= 1 && measured <= 25,
    headroom: Number((25 - measured).toFixed(2)),
    unit: 'countries' as const,
  };
}
