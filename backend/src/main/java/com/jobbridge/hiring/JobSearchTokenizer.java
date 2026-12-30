package com.jobbridge.hiring;

import java.util.LinkedHashSet;
import java.util.List;
import java.util.Set;

public final class JobSearchTokenizer {
    private static final Set<String> STOP = Set.of("and", "or", "the", "for", "with", "in", "at", "of");

    public List<String> tokenize(String rawQuery) {
        if (rawQuery == null || rawQuery.isBlank()) return List.of();
        Set<String> tokens = new LinkedHashSet<>();
        for (String part : rawQuery.toLowerCase().split("[^a-z0-9+#]+")) {
            if (part.length() >= 2 && !STOP.contains(part)) {
                tokens.add(part);
                if (tokens.size() == 8) break;
            }
        }
        return List.copyOf(tokens);
    }
}
