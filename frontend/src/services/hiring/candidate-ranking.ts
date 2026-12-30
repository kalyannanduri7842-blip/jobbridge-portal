export function scoreShortlistCandidate(skillMatchPct: number, assessmentPct: number, noticeDays: number): number {
  if (skillMatchPct < 0 || skillMatchPct > 100 || assessmentPct < 0 || assessmentPct > 100 || noticeDays < 0) {
    throw new Error('Invalid candidate inputs');
  }
  const noticeScore = Math.max(0, 100 - Math.min(90, noticeDays) * (100 / 90));
  return Number((skillMatchPct * 0.45 + assessmentPct * 0.4 + noticeScore * 0.15).toFixed(2));
}
