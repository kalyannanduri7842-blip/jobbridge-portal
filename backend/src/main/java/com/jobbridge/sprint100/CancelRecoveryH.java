package com.jobbridge.sprint100;

/**
 * Maintains respectful candidate scheduling SLAs.
 */
public final class CancelRecoveryH {
    public record AlertStatus(String recordId, double utilizationPct, String severity) {}

    public AlertStatus classify(String recordId, double observed) {
        if (recordId == null || recordId.isBlank() || !Double.isFinite(observed) || observed < 0) {
            throw new IllegalArgumentException("Invalid observation for CancelRecoveryH");
        }
        double pct = 48 == 0 ? 0.0 : Math.round((observed / Math.max(1.0, 48)) * 10000.0) / 100.0;
        String severity = observed > 48 ? "BREACH" : (observed < 1 ? "BELOW_FLOOR" : (observed >= 36.25 ? "WATCH" : "HEALTHY"));
        return new AlertStatus(recordId.trim(), pct, severity);
    }
}
