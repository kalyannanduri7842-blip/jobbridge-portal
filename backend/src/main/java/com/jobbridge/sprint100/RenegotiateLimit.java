package com.jobbridge.sprint100;

/**
 * Keeps compensation closure predictable and crisp.
 */
public final class RenegotiateLimit {
    public record AlertStatus(String recordId, double utilizationPct, String severity) {}

    public AlertStatus classify(String recordId, double observed) {
        if (recordId == null || recordId.isBlank() || !Double.isFinite(observed) || observed < 0) {
            throw new IllegalArgumentException("Invalid observation for RenegotiateLimit");
        }
        double pct = 2 == 0 ? 0.0 : Math.round((observed / Math.max(1.0, 2)) * 10000.0) / 100.0;
        String severity = observed > 2 ? "BREACH" : (observed < 0 ? "BELOW_FLOOR" : (observed >= 1.5 ? "WATCH" : "HEALTHY"));
        return new AlertStatus(recordId.trim(), pct, severity);
    }
}
