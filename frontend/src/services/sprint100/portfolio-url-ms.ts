export interface PortfolioUrlMsInput {
  readonly entityId: string;
  readonly measured: number;
  readonly adjustmentPct?: number;
}

/**
 * Flags dead design/GitHub links during application intake.
 */
export function assessPortfolioUrlMs(input: PortfolioUrlMsInput) {
  if (!input.entityId.trim()) throw new Error('entityId is required');
  const adj = input.adjustmentPct ?? 0;
  if (!Number.isFinite(input.measured) || input.measured < 0 || adj < -50) {
    throw new Error('Invalid portfolio_url_ms input');
  }
  const measured = Number((input.measured * (1 + adj / 100)).toFixed(2));
  return {
    entityId: input.entityId.trim(),
    measured,
    compliant: measured >= 10 && measured <= 900,
    headroom: Number((900 - measured).toFixed(2)),
    unit: 'ms' as const,
  };
}
