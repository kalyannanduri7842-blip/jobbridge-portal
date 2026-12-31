import { describe, expect, it } from 'vitest';
import { classifyBioCharLimit } from '../../services/sprint100/bio-char-limit';

describe('classifyBioCharLimit', () => {
  it('flags healthy vs breach states for bio_char_limit', () => {
    expect(classifyBioCharLimit('rec-1', 770.0).severity).toMatch(/HEALTHY|WATCH/);
    expect(classifyBioCharLimit('rec-2', 1939.0).severity).toBe('BREACH');
  });
});
