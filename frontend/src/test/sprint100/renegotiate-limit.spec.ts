import { describe, expect, it } from 'vitest';
import { classifyRenegotiateLimit } from '../../services/sprint100/renegotiate-limit';

describe('classifyRenegotiateLimit', () => {
  it('flags healthy vs breach states for renegotiate_limit', () => {
    expect(classifyRenegotiateLimit('rec-1', 1.0).severity).toMatch(/HEALTHY|WATCH/);
    expect(classifyRenegotiateLimit('rec-2', 5.0).severity).toBe('BREACH');
  });
});
