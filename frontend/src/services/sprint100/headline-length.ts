export interface HeadlineLengthInput {
  readonly entityId: string;
  readonly measured: number;
  readonly adjustmentPct?: number;
}

/**
 * Improves recruiter search preview readability.
 */
export function assessHeadlineLength(input: HeadlineLengthInput) {
  if (!input.entityId.trim()) throw new Error('entityId is required');
  const adj = input.adjustmentPct ?? 0;
  if (!Number.isFinite(input.measured) || input.measured < 0 || adj < -50) {
    throw new Error('Invalid headline_length input');
  }
  const measured = Number((input.measured * (1 + adj / 100)).toFixed(2));
  return {
    entityId: input.entityId.trim(),
    measured,
    compliant: measured >= 15 && measured <= 120,
    headroom: Number((120 - measured).toFixed(2)),
    unit: 'chars' as const,
  };
}
