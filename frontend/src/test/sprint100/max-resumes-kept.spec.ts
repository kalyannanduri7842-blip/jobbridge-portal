import { describe, expect, it } from 'vitest';
import { auditMaxResumesKeptBatch } from '../../services/sprint100/max-resumes-kept';

describe('auditMaxResumesKeptBatch', () => {
  it('computes mean batch value and verifies [1, 5] target', () => {
    expect(auditMaxResumesKeptBatch([3.0, 3.0]).withinTarget).toBe(true);
    expect(auditMaxResumesKeptBatch([8.0, 8.0]).withinTarget).toBe(false);
  });
});
