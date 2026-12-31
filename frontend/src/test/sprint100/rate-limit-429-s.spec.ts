import { describe, expect, it } from 'vitest';
import { classifyRateLimit429S } from '../../services/sprint100/rate-limit-429-s';

describe('classifyRateLimit429S', () => {
  it('flags healthy vs breach states for rate_limit_429_s', () => {
    expect(classifyRateLimit429S('rec-1', 67.5).severity).toMatch(/HEALTHY|WATCH/);
    expect(classifyRateLimit429S('rec-2', 152.5).severity).toBe('BREACH');
  });
});
