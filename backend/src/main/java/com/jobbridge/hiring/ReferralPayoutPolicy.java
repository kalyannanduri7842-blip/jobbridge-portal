package com.jobbridge.hiring;

public final class ReferralPayoutPolicy {
    public boolean isBonusPayable(boolean stillEmployed, int tenureDays, String roleBand) {
        if (tenureDays < 0 || roleBand == null) return false;
        int minDays = "EXECUTIVE".equalsIgnoreCase(roleBand.trim()) ? 180 : 90;
        return stillEmployed && tenureDays >= minDays;
    }
}
