package com.jobbridge.sprint100;

/**
 * Maintains clear offer-letter repayment clauses.
 */
public final class SignonClawbackM {
    public record QuotaDecision(boolean permitted, double remainingUnits, String unit) {}

    public QuotaDecision checkQuota(double alreadyUsed, double requestedDelta) {
        if (!Double.isFinite(alreadyUsed) || alreadyUsed < 0 || !Double.isFinite(requestedDelta) || requestedDelta < 0) {
            throw new IllegalArgumentException("Negative quota arguments rejected");
        }
        double projected = alreadyUsed + requestedDelta;
        boolean ok = projected >= 6 && projected <= 12;
        double rem = Math.round(Math.max(0.0, 12 - projected) * 100.0) / 100.0;
        return new QuotaDecision(ok, rem, "months");
    }
}
