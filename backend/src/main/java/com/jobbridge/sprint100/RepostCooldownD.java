package com.jobbridge.sprint100;

/**
 * Keeps search feed fresh without spam cloning.
 */
public final class RepostCooldownD {
    public record QuotaDecision(boolean permitted, double remainingUnits, String unit) {}

    public QuotaDecision checkQuota(double alreadyUsed, double requestedDelta) {
        if (!Double.isFinite(alreadyUsed) || alreadyUsed < 0 || !Double.isFinite(requestedDelta) || requestedDelta < 0) {
            throw new IllegalArgumentException("Negative quota arguments rejected");
        }
        double projected = alreadyUsed + requestedDelta;
        boolean ok = projected >= 14 && projected <= 365;
        double rem = Math.round(Math.max(0.0, 365 - projected) * 100.0) / 100.0;
        return new QuotaDecision(ok, rem, "days");
    }
}
