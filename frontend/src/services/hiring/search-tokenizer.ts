const STOP_WORDS = new Set(['and', 'or', 'the', 'for', 'with', 'in', 'at', 'of']);

export function tokenizeJobSearchQuery(rawQuery: string): string[] {
  const tokens = new Set<string>();
  for (const part of rawQuery.toLowerCase().split(/[^a-z0-9+#]+/)) {
    if (part.length >= 2 && !STOP_WORDS.has(part)) {
      tokens.add(part);
      if (tokens.size === 8) break;
    }
  }
  return Array.from(tokens);
}
