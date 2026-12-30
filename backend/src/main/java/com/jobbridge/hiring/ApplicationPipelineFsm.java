package com.jobbridge.hiring;

import java.util.Map;
import java.util.Set;

public final class ApplicationPipelineFsm {
    private static final Map<String, Set<String>> ALLOWED = Map.of(
        "APPLIED", Set.of("SCREENING", "REJECTED", "WITHDRAWN"),
        "SCREENING", Set.of("INTERVIEW", "REJECTED", "WITHDRAWN"),
        "INTERVIEW", Set.of("OFFER", "REJECTED", "WITHDRAWN"),
        "OFFER", Set.of("HIRED", "DECLINED", "WITHDRAWN"),
        "HIRED", Set.of(),
        "REJECTED", Set.of(),
        "DECLINED", Set.of(),
        "WITHDRAWN", Set.of()
    );

    public boolean canMove(String fromStage, String toStage) {
        if (fromStage == null || toStage == null) return false;
        Set<String> next = ALLOWED.get(fromStage.trim().toUpperCase());
        return next != null && next.contains(toStage.trim().toUpperCase());
    }
}
