package com.jobbridge.hiring;

import java.util.List;

public final class JobApplyRateLimiter {
    public boolean isAllowed(List<Long> applyEpochsSec, long nowSec, int maxPerHour) {
        if (maxPerHour <= 0) throw new IllegalArgumentException("maxPerHour must be positive");
        long cutoff = nowSec - 3600L;
        int recent = 0;
        if (applyEpochsSec != null) {
            for (long ts : applyEpochsSec) {
                if (ts > cutoff && ts <= nowSec) recent++;
            }
        }
        return recent < maxPerHour;
    }
}
