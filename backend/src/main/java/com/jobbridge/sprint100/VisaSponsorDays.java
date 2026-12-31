package com.jobbridge.sprint100;

/**
 * Flags urgent immigration renewal timelines early.
 */
public final class VisaSponsorDays {
    public record QuotaDecision(boolean permitted, double remainingUnits, String unit) {}

    public QuotaDecision checkQuota(double alreadyUsed, double requestedDelta) {
        if (!Double.isFinite(alreadyUsed) || alreadyUsed < 0 || !Double.isFinite(requestedDelta) || requestedDelta < 0) {
            throw new IllegalArgumentException("Negative quota arguments rejected");
        }
        double projected = alreadyUsed + requestedDelta;
        boolean ok = projected >= 90 && projected <= 1825;
        double rem = Math.round(Math.max(0.0, 1825 - projected) * 100.0) / 100.0;
        return new QuotaDecision(ok, rem, "days");
    }
}
