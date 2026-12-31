import { describe, expect, it } from 'vitest';
import { auditInactiveArchiveDBatch } from '../../services/sprint100/inactive-archive-d';

describe('auditInactiveArchiveDBatch', () => {
  it('computes mean batch value and verifies [0, 180] target', () => {
    expect(auditInactiveArchiveDBatch([90.0, 90.0]).withinTarget).toBe(true);
    expect(auditInactiveArchiveDBatch([235.0, 235.0]).withinTarget).toBe(false);
  });
});
