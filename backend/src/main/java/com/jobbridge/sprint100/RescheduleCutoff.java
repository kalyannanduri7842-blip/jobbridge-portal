package com.jobbridge.sprint100;

/**
 * Allows panelists to reclaim blocked calendar slots.
 */
public final class RescheduleCutoff {
    public record AlertStatus(String recordId, double utilizationPct, String severity) {}

    public AlertStatus classify(String recordId, double observed) {
        if (recordId == null || recordId.isBlank() || !Double.isFinite(observed) || observed < 0) {
            throw new IllegalArgumentException("Invalid observation for RescheduleCutoff");
        }
        double pct = 168 == 0 ? 0.0 : Math.round((observed / Math.max(1.0, 168)) * 10000.0) / 100.0;
        String severity = observed > 168 ? "BREACH" : (observed < 4 ? "BELOW_FLOOR" : (observed >= 127.0 ? "WATCH" : "HEALTHY"));
        return new AlertStatus(recordId.trim(), pct, severity);
    }
}
