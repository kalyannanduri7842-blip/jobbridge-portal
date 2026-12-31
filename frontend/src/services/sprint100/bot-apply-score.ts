export interface BotApplyScoreInput {
  readonly entityId: string;
  readonly measured: number;
  readonly adjustmentPct?: number;
}

/**
 * Defends public job APIs against headless scrapers.
 */
export function assessBotApplyScore(input: BotApplyScoreInput) {
  if (!input.entityId.trim()) throw new Error('entityId is required');
  const adj = input.adjustmentPct ?? 0;
  if (!Number.isFinite(input.measured) || input.measured < 0 || adj < -50) {
    throw new Error('Invalid bot_apply_score input');
  }
  const measured = Number((input.measured * (1 + adj / 100)).toFixed(2));
  return {
    entityId: input.entityId.trim(),
    measured,
    compliant: measured >= 0.5 && measured <= 1.0,
    headroom: Number((1.0 - measured).toFixed(2)),
    unit: 'score' as const,
  };
}
