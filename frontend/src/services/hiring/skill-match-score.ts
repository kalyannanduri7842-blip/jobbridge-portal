export function computeSkillMatch(requiredSkills: readonly string[], candidateSkills: readonly string[]) {
  if (requiredSkills.length === 0) return { matchedCount: 0, requiredCount: 0, matchPct: 100, missingSkills: [] as string[] };
  const have = new Set(candidateSkills.map((s) => s.trim().toLowerCase()).filter(Boolean));
  const missingSkills: string[] = [];
  let matchedCount = 0;
  for (const req of requiredSkills) {
    if (have.has(req.trim().toLowerCase())) matchedCount += 1;
    else missingSkills.push(req.trim());
  }
  return {
    matchedCount,
    requiredCount: requiredSkills.length,
    matchPct: Math.round((matchedCount / requiredSkills.length) * 100),
    missingSkills,
  };
}
