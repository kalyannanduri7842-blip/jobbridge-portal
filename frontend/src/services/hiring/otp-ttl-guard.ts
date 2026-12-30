export function checkOtpWindow(issuedEpochSec: number, nowEpochSec: number, failedAttempts: number) {
  if (nowEpochSec < issuedEpochSec || failedAttempts < 0) return 'INVALID';
  if (failedAttempts >= 5) return 'LOCKED_MAX_ATTEMPTS';
  if (nowEpochSec - issuedEpochSec > 900) return 'EXPIRED';
  return 'VALID_WINDOW';
}
