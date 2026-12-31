import { describe, expect, it } from 'vitest';
import { assessCoverNoteChars } from '../../services/sprint100/cover-note-chars';

describe('assessCoverNoteChars', () => {
  it('verifies cover_note_chars compliance inside [50, 2500] chars', () => {
    const ok = assessCoverNoteChars({ entityId: 'applications-01', measured: 1275.0 });
    expect(ok.compliant).toBe(true);
    expect(ok.headroom).toBeGreaterThanOrEqual(0);
    expect(assessCoverNoteChars({ entityId: 'applications-02', measured: 3236.0 }).compliant).toBe(false);
  });
});
