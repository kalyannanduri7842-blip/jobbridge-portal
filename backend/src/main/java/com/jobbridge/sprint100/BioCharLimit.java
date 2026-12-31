package com.jobbridge.sprint100;

/**
 * Keeps candidate profile cards crisp and scannable.
 */
public final class BioCharLimit {
    public record AlertStatus(String recordId, double utilizationPct, String severity) {}

    public AlertStatus classify(String recordId, double observed) {
        if (recordId == null || recordId.isBlank() || !Double.isFinite(observed) || observed < 0) {
            throw new IllegalArgumentException("Invalid observation for BioCharLimit");
        }
        double pct = 1500 == 0 ? 0.0 : Math.round((observed / Math.max(1.0, 1500)) * 10000.0) / 100.0;
        String severity = observed > 1500 ? "BREACH" : (observed < 40 ? "BELOW_FLOOR" : (observed >= 1135.0 ? "WATCH" : "HEALTHY"));
        return new AlertStatus(recordId.trim(), pct, severity);
    }
}
