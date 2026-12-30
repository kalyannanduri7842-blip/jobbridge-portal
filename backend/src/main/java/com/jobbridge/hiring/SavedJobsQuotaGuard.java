package com.jobbridge.hiring;

import java.util.Set;

public final class SavedJobsQuotaGuard {
    public String canBookmark(Set<Long> currentIds, long jobId, int maxBookmarks) {
        if (maxBookmarks <= 0) throw new IllegalArgumentException("maxBookmarks must be positive");
        if (currentIds != null && currentIds.contains(jobId)) return "ALREADY_SAVED";
        if (currentIds != null && currentIds.size() >= maxBookmarks) return "QUOTA_EXCEEDED";
        return "ALLOWED";
    }
}
