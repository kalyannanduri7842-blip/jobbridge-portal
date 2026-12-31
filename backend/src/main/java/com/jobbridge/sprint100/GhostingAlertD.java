package com.jobbridge.sprint100;

/**
 * Ensures candidates receive timely final updates.
 */
public final class GhostingAlertD {
    public record AlertStatus(String recordId, double utilizationPct, String severity) {}

    public AlertStatus classify(String recordId, double observed) {
        if (recordId == null || recordId.isBlank() || !Double.isFinite(observed) || observed < 0) {
            throw new IllegalArgumentException("Invalid observation for GhostingAlertD");
        }
        double pct = 7 == 0 ? 0.0 : Math.round((observed / Math.max(1.0, 7)) * 10000.0) / 100.0;
        String severity = observed > 7 ? "BREACH" : (observed < 0 ? "BELOW_FLOOR" : (observed >= 5.25 ? "WATCH" : "HEALTHY"));
        return new AlertStatus(recordId.trim(), pct, severity);
    }
}
