import { describe, expect, it } from 'vitest';
import { classifyRescheduleCutoff } from '../../services/sprint100/reschedule-cutoff';

describe('classifyRescheduleCutoff', () => {
  it('flags healthy vs breach states for reschedule_cutoff', () => {
    expect(classifyRescheduleCutoff('rec-1', 86.0).severity).toMatch(/HEALTHY|WATCH/);
    expect(classifyRescheduleCutoff('rec-2', 218.2).severity).toBe('BREACH');
  });
});
