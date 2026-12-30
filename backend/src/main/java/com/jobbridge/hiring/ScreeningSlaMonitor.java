package com.jobbridge.hiring;

public final class ScreeningSlaMonitor {
    public String checkAging(int daysInAppliedStage) {
        if (daysInAppliedStage < 0) throw new IllegalArgumentException("Days must be non-negative");
        if (daysInAppliedStage > 7) return "SLA_BREACHED";
        if (daysInAppliedStage >= 5) return "DUE_SOON";
        return "FRESH";
    }
}
