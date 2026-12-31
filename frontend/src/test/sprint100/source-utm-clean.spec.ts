import { describe, expect, it } from 'vitest';
import { classifySourceUtmClean } from '../../services/sprint100/source-utm-clean';

describe('classifySourceUtmClean', () => {
  it('flags healthy vs breach states for source_utm_clean', () => {
    expect(classifySourceUtmClean('rec-1', 99.0).severity).toMatch(/HEALTHY|WATCH/);
    expect(classifySourceUtmClean('rec-2', 103.0).severity).toBe('BREACH');
  });
});
