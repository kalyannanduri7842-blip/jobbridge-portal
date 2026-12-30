export function canBookmarkJob(currentIds: readonly number[], jobId: number, maxBookmarks = 100): 'ALLOWED' | 'ALREADY_SAVED' | 'QUOTA_EXCEEDED' {
  if (maxBookmarks <= 0) throw new Error('maxBookmarks must be positive');
  if (currentIds.includes(jobId)) return 'ALREADY_SAVED';
  if (currentIds.length >= maxBookmarks) return 'QUOTA_EXCEEDED';
  return 'ALLOWED';
}
