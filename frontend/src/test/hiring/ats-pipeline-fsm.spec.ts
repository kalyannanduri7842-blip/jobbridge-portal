import { describe, expect, it } from 'vitest';
import { canAdvanceAtsStage } from '../../services/hiring/ats-pipeline-fsm';

describe('canAdvanceAtsStage', () => {
  it('blocks skipping interview straight from APPLIED to OFFER', () => {
    expect(canAdvanceAtsStage('APPLIED', 'SCREENING')).toBe(true);
    expect(canAdvanceAtsStage('APPLIED', 'OFFER')).toBe(false);
    expect(canAdvanceAtsStage('HIRED', 'INTERVIEW')).toBe(false);
  });
});
