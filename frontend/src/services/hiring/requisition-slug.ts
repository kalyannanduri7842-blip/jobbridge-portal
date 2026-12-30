export function buildRequisitionSlug(jobId: number, rawTitle: string): string {
  if (jobId <= 0 || !rawTitle.trim()) throw new Error('jobId and title are required');
  let cleaned = rawTitle.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-+|-+$/g, '');
  if (cleaned.length > 48) cleaned = cleaned.slice(0, 48).replace(/-+$/g, '');
  return `${cleaned}-${jobId}`;
}
