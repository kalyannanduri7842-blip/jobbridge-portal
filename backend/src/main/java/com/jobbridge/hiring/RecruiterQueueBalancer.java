package com.jobbridge.hiring;

import java.util.Comparator;
import java.util.List;
import java.util.Optional;

public final class RecruiterQueueBalancer {
    public record RecruiterLoad(long recruiterId, boolean active, int openReqs, int activeCandidates) {}

    public Optional<Long> assignRecruiter(List<RecruiterLoad> recruiters) {
        if (recruiters == null) return Optional.empty();
        return recruiters.stream()
            .filter(RecruiterLoad::active)
            .min(Comparator.comparingInt((RecruiterLoad r) -> r.activeCandidates() + r.openReqs() * 5)
                .thenComparingLong(RecruiterLoad::recruiterId))
            .map(RecruiterLoad::recruiterId);
    }
}
