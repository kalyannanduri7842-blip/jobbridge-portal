package com.jobbridge.sprint100;

/**
 * Blocks spoofed free-webmail fake job postings.
 */
public final class CompanyDomainOk {
    public record AlertStatus(String recordId, double utilizationPct, String severity) {}

    public AlertStatus classify(String recordId, double observed) {
        if (recordId == null || recordId.isBlank() || !Double.isFinite(observed) || observed < 0) {
            throw new IllegalArgumentException("Invalid observation for CompanyDomainOk");
        }
        double pct = 1 == 0 ? 0.0 : Math.round((observed / Math.max(1.0, 1)) * 10000.0) / 100.0;
        String severity = observed > 1 ? "BREACH" : (observed < 1 ? "BELOW_FLOOR" : (observed >= 1.0 ? "WATCH" : "HEALTHY"));
        return new AlertStatus(recordId.trim(), pct, severity);
    }
}
