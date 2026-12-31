import { describe, expect, it } from 'vitest';
import { classifyDiversitySlate } from '../../services/sprint100/diversity-slate';

describe('classifyDiversitySlate', () => {
  it('flags healthy vs breach states for diversity_slate', () => {
    expect(classifyDiversitySlate('rec-1', 90.0).severity).toMatch(/HEALTHY|WATCH/);
    expect(classifyDiversitySlate('rec-2', 107.0).severity).toBe('BREACH');
  });
});
