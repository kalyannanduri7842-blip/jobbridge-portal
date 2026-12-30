export function classifyExperienceBand(candidateYears: number, minYears: number, maxYears: number): 'UNDER_QUALIFIED' | 'STRONG_FIT' | 'OVER_QUALIFIED' {
  if (candidateYears < 0 || minYears < 0 || maxYears < minYears) throw new Error('Invalid experience range');
  if (candidateYears < minYears) return 'UNDER_QUALIFIED';
  if (candidateYears <= maxYears) return 'STRONG_FIT';
  return 'OVER_QUALIFIED';
}
