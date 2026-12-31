package com.jobbridge.sprint100;

/**
 * Stabilizes search endpoints under crawler spikes.
 */
public final class RateLimit429S {
    public record AlertStatus(String recordId, double utilizationPct, String severity) {}

    public AlertStatus classify(String recordId, double observed) {
        if (recordId == null || recordId.isBlank() || !Double.isFinite(observed) || observed < 0) {
            throw new IllegalArgumentException("Invalid observation for RateLimit429S");
        }
        double pct = 120 == 0 ? 0.0 : Math.round((observed / Math.max(1.0, 120)) * 10000.0) / 100.0;
        String severity = observed > 120 ? "BREACH" : (observed < 15 ? "BELOW_FLOOR" : (observed >= 93.75 ? "WATCH" : "HEALTHY"));
        return new AlertStatus(recordId.trim(), pct, severity);
    }
}
