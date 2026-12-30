package com.jobbridge.hiring;

public final class ReapplyCooldownPolicy {
    public record Eligibility(boolean eligible, int daysRemaining) {}

    public Eligibility canReapply(int daysSinceLastRejection, int cooldownDays) {
        if (daysSinceLastRejection < 0 || cooldownDays < 0) {
            throw new IllegalArgumentException("Days cannot be negative");
        }
        if (daysSinceLastRejection >= cooldownDays) return new Eligibility(true, 0);
        return new Eligibility(false, cooldownDays - daysSinceLastRejection);
    }
}
