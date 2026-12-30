import { describe, expect, it } from 'vitest';
import { calculateRelocationStipend } from '../../services/hiring/relocation-stipend';

describe('calculateRelocationStipend', () => {
  it('calculates tiered stipend by distance and family move flag', () => {
    expect(calculateRelocationStipend(25, true)).toBe(0);
    expect(calculateRelocationStipend(950, true)).toBe(90000);
  });
});
