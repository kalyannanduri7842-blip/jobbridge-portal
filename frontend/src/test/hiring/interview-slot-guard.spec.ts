import { describe, expect, it } from 'vitest';
import { hasInterviewBufferCollision } from '../../services/hiring/interview-slot-guard';

describe('hasInterviewBufferCollision', () => {
  it('enforces 15-minute cool-down buffer between interviews', () => {
    const cal = [{ startMin: 600, endMin: 660 }];
    expect(hasInterviewBufferCollision(cal, { startMin: 665, endMin: 710 }, 15)).toBe(true);
    expect(hasInterviewBufferCollision(cal, { startMin: 675, endMin: 720 }, 15)).toBe(false);
  });
});
