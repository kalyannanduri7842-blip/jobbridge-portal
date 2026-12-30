package com.jobbridge.hiring;

import java.time.LocalDate;

public final class RequisitionExpiryPolicy {
    public String evaluatePostingState(LocalDate today, LocalDate deadline, int currentApplicants, int maxApplicants) {
        if (today == null || deadline == null || currentApplicants < 0 || maxApplicants <= 0) {
            throw new IllegalArgumentException("Invalid requisition state");
        }
        if (today.isAfter(deadline)) return "CLOSED_EXPIRED";
        if (currentApplicants >= maxApplicants) return "CLOSED_QUOTA_FILLED";
        return "ACCEPTING_APPLICATIONS";
    }
}
