export interface InterviewBlock {
  readonly startMin: number;
  readonly endMin: number;
}

export function hasInterviewBufferCollision(calendar: readonly InterviewBlock[], proposed: InterviewBlock, bufferMinutes = 15): boolean {
  if (proposed.endMin <= proposed.startMin || bufferMinutes < 0) throw new Error('Invalid interview slot');
  const pStart = proposed.startMin - bufferMinutes;
  const pEnd = proposed.endMin + bufferMinutes;
  return calendar.some((b) => pStart < b.endMin && b.startMin < pEnd);
}
