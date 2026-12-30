export function evaluatePostingState(todayIso: string, deadlineIso: string, currentApplicants: number, maxApplicants: number) {
  if (currentApplicants < 0 || maxApplicants <= 0) throw new Error('Invalid applicant counters');
  if (todayIso > deadlineIso) return 'CLOSED_EXPIRED';
  if (currentApplicants >= maxApplicants) return 'CLOSED_QUOTA_FILLED';
  return 'ACCEPTING_APPLICATIONS';
}
