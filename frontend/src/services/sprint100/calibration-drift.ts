/**
 * Surfaces miscalibrated scoring rubrics early.
 */
export function auditCalibrationDriftBatch(readings: readonly number[]) {
  if (readings.length === 0) return { count: 0, averageValue: 0, withinTarget: false };
  let sum = 0;
  for (const r of readings) {
    if (!Number.isFinite(r) || r < 0) throw new Error('Invalid batch sample for calibration_drift');
    sum += r;
  }
  const averageValue = Number((sum / readings.length).toFixed(2));
  return {
    count: readings.length,
    averageValue,
    withinTarget: averageValue >= 0 && averageValue <= 1.0,
  };
}
