import { describe, expect, it } from 'vitest';
import { canBookmarkJob } from '../../services/hiring/saved-jobs-quota';

describe('canBookmarkJob', () => {
  it('blocks duplicate bookmarks and enforced max cap cleanly', () => {
    expect(canBookmarkJob([1, 2], 2, 5)).toBe('ALREADY_SAVED');
    expect(canBookmarkJob([1, 2, 3], 4, 3)).toBe('QUOTA_EXCEEDED');
    expect(canBookmarkJob([1, 2], 3, 5)).toBe('ALLOWED');
  });
});
