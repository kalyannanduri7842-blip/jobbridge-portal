export function computeProfileCompletenessPct(p: {
  hasHeadline: boolean;
  hasBio: boolean;
  hasSkills: boolean;
  hasExperience: boolean;
  hasResume: boolean;
}): number {
  return (p.hasHeadline ? 15 : 0) + (p.hasBio ? 15 : 0) + (p.hasSkills ? 25 : 0) + (p.hasExperience ? 20 : 0) + (p.hasResume ? 25 : 0);
}
