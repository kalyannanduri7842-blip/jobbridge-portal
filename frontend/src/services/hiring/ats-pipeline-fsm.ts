const ALLOWED: Record<string, readonly string[]> = {
  APPLIED: ['SCREENING', 'REJECTED', 'WITHDRAWN'],
  SCREENING: ['INTERVIEW', 'REJECTED', 'WITHDRAWN'],
  INTERVIEW: ['OFFER', 'REJECTED', 'WITHDRAWN'],
  OFFER: ['HIRED', 'DECLINED', 'WITHDRAWN'],
  HIRED: [],
  REJECTED: [],
  DECLINED: [],
  WITHDRAWN: [],
};

export function canAdvanceAtsStage(fromStage: string, toStage: string): boolean {
  return (ALLOWED[fromStage.trim().toUpperCase()] ?? []).includes(toStage.trim().toUpperCase());
}
