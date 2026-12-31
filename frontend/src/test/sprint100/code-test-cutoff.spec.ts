import { describe, expect, it } from 'vitest';
import { classifyCodeTestCutoff } from '../../services/sprint100/code-test-cutoff';

describe('classifyCodeTestCutoff', () => {
  it('flags healthy vs breach states for code_test_cutoff', () => {
    expect(classifyCodeTestCutoff('rec-1', 82.5).severity).toMatch(/HEALTHY|WATCH/);
    expect(classifyCodeTestCutoff('rec-2', 111.5).severity).toBe('BREACH');
  });
});
