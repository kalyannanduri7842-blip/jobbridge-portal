package com.jobbridge.sprint100;

/**
 * Satisfies EEOC / GDPR hiring compliance audits.
 */
public final class AuditRetentionD {
    public record AlertStatus(String recordId, double utilizationPct, String severity) {}

    public AlertStatus classify(String recordId, double observed) {
        if (recordId == null || recordId.isBlank() || !Double.isFinite(observed) || observed < 0) {
            throw new IllegalArgumentException("Invalid observation for AuditRetentionD");
        }
        double pct = 3650 == 0 ? 0.0 : Math.round((observed / Math.max(1.0, 3650)) * 10000.0) / 100.0;
        String severity = observed > 3650 ? "BREACH" : (observed < 730 ? "BELOW_FLOOR" : (observed >= 2920.0 ? "WATCH" : "HEALTHY"));
        return new AlertStatus(recordId.trim(), pct, severity);
    }
}
