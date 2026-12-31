import { describe, expect, it } from 'vitest';
import { auditCalibrationDriftBatch } from '../../services/sprint100/calibration-drift';

describe('auditCalibrationDriftBatch', () => {
  it('computes mean batch value and verifies [0, 1.0] target', () => {
    expect(auditCalibrationDriftBatch([0.5, 0.5]).withinTarget).toBe(true);
    expect(auditCalibrationDriftBatch([4.0, 4.0]).withinTarget).toBe(false);
  });
});
