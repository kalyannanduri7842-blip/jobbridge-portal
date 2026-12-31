export interface CoverNoteCharsInput {
  readonly entityId: string;
  readonly measured: number;
  readonly adjustmentPct?: number;
}

/**
 * Encourages concise tailored candidate introductions.
 */
export function assessCoverNoteChars(input: CoverNoteCharsInput) {
  if (!input.entityId.trim()) throw new Error('entityId is required');
  const adj = input.adjustmentPct ?? 0;
  if (!Number.isFinite(input.measured) || input.measured < 0 || adj < -50) {
    throw new Error('Invalid cover_note_chars input');
  }
  const measured = Number((input.measured * (1 + adj / 100)).toFixed(2));
  return {
    entityId: input.entityId.trim(),
    measured,
    compliant: measured >= 50 && measured <= 2500,
    headroom: Number((2500 - measured).toFixed(2)),
    unit: 'chars' as const,
  };
}
