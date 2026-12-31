import { describe, expect, it } from 'vitest';
import { classifySearchP95Ms } from '../../services/sprint100/search-p95-ms';

describe('classifySearchP95Ms', () => {
  it('flags healthy vs breach states for search_p95_ms', () => {
    expect(classifySearchP95Ms('rec-1', 92.5).severity).toMatch(/HEALTHY|WATCH/);
    expect(classifySearchP95Ms('rec-2', 233.5).severity).toBe('BREACH');
  });
});
