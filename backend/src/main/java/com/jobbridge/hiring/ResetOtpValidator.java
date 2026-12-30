package com.jobbridge.hiring;

public final class ResetOtpValidator {
    public String checkOtpAttempt(long issuedEpochSec, long nowEpochSec, int failedAttempts) {
        if (nowEpochSec < issuedEpochSec || failedAttempts < 0) return "INVALID";
        if (failedAttempts >= 5) return "LOCKED_MAX_ATTEMPTS";
        if ((nowEpochSec - issuedEpochSec) > 900L) return "EXPIRED";
        return "VALID_WINDOW";
    }
}
