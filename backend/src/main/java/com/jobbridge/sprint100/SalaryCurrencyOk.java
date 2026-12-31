package com.jobbridge.sprint100;

/**
 * Normalizes international salary search filters.
 */
public final class SalaryCurrencyOk {
    public record AlertStatus(String recordId, double utilizationPct, String severity) {}

    public AlertStatus classify(String recordId, double observed) {
        if (recordId == null || recordId.isBlank() || !Double.isFinite(observed) || observed < 0) {
            throw new IllegalArgumentException("Invalid observation for SalaryCurrencyOk");
        }
        double pct = 3 == 0 ? 0.0 : Math.round((observed / Math.max(1.0, 3)) * 10000.0) / 100.0;
        String severity = observed > 3 ? "BREACH" : (observed < 3 ? "BELOW_FLOOR" : (observed >= 3.0 ? "WATCH" : "HEALTHY"));
        return new AlertStatus(recordId.trim(), pct, severity);
    }
}
