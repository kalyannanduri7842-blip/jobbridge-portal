export interface RecruiterLoad {
  readonly recruiterId: number;
  readonly active: boolean;
  readonly openReqs: number;
  readonly activeCandidates: number;
}

export function selectRecruiterAssignee(recruiters: readonly RecruiterLoad[]): number | null {
  const active = recruiters
    .filter((r) => r.active)
    .sort((a, b) => a.activeCandidates + a.openReqs * 5 - (b.activeCandidates + b.openReqs * 5) || a.recruiterId - b.recruiterId);
  return active.length > 0 ? active[0].recruiterId : null;
}
