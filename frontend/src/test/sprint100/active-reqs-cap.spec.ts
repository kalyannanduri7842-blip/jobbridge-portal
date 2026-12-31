import { describe, expect, it } from 'vitest';
import { classifyActiveReqsCap } from '../../services/sprint100/active-reqs-cap';

describe('classifyActiveReqsCap', () => {
  it('flags healthy vs breach states for active_reqs_cap', () => {
    expect(classifyActiveReqsCap('rec-1', 3.0).severity).toMatch(/HEALTHY|WATCH/);
    expect(classifyActiveReqsCap('rec-2', 8.0).severity).toBe('BREACH');
  });
});
