package com.jobbridge.hiring;

import java.util.List;

public final class InterviewSlotCollisionGuard {
    public record InterviewBlock(long startMin, long endMin) {}

    public boolean collidesWithBuffer(List<InterviewBlock> calendar, InterviewBlock proposed, int bufferMinutes) {
        if (proposed.endMin() <= proposed.startMin() || bufferMinutes < 0) {
            throw new IllegalArgumentException("Invalid interview slot");
        }
        if (calendar == null) return false;
        long pStart = proposed.startMin() - bufferMinutes;
        long pEnd = proposed.endMin() + bufferMinutes;
        for (InterviewBlock b : calendar) {
            if (pStart < b.endMin() && b.startMin() < pEnd) return true;
        }
        return false;
    }
}
