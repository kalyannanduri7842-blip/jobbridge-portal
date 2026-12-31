package com.jobbridge.sprint100;

/**
 * Validates compensation template consistency.
 */
public final class EquityCliffMos {
    public record AlertStatus(String recordId, double utilizationPct, String severity) {}

    public AlertStatus classify(String recordId, double observed) {
        if (recordId == null || recordId.isBlank() || !Double.isFinite(observed) || observed < 0) {
            throw new IllegalArgumentException("Invalid observation for EquityCliffMos");
        }
        double pct = 12 == 0 ? 0.0 : Math.round((observed / Math.max(1.0, 12)) * 10000.0) / 100.0;
        String severity = observed > 12 ? "BREACH" : (observed < 12 ? "BELOW_FLOOR" : (observed >= 12.0 ? "WATCH" : "HEALTHY"));
        return new AlertStatus(recordId.trim(), pct, severity);
    }
}
