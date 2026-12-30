import { describe, expect, it } from 'vitest';
import { selectRecruiterAssignee } from '../../services/hiring/recruiter-balancer';

describe('selectRecruiterAssignee', () => {
  it('assigns to lowest weighted workload active recruiter', () => {
    const picked = selectRecruiterAssignee([
      { recruiterId: 1, active: true, openReqs: 4, activeCandidates: 30 },
      { recruiterId: 2, active: true, openReqs: 2, activeCandidates: 15 },
      { recruiterId: 3, active: false, openReqs: 0, activeCandidates: 0 },
    ]);
    expect(picked).toBe(2);
  });
});
