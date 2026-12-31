export interface VideoLinkLeadMInput {
  readonly entityId: string;
  readonly measured: number;
  readonly adjustmentPct?: number;
}

/**
 * Eliminates last-minute broken call link panics.
 */
export function assessVideoLinkLeadM(input: VideoLinkLeadMInput) {
  if (!input.entityId.trim()) throw new Error('entityId is required');
  const adj = input.adjustmentPct ?? 0;
  if (!Number.isFinite(input.measured) || input.measured < 0 || adj < -50) {
    throw new Error('Invalid video_link_lead_m input');
  }
  const measured = Number((input.measured * (1 + adj / 100)).toFixed(2));
  return {
    entityId: input.entityId.trim(),
    measured,
    compliant: measured >= 60 && measured <= 1440,
    headroom: Number((1440 - measured).toFixed(2)),
    unit: 'minutes' as const,
  };
}
