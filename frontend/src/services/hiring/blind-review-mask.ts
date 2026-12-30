export function redactForBlindReview(summaryText: string): string {
  return summaryText
    .replace(/[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}/g, '[REDACTED_EMAIL]')
    .replace(/\+?\d[\d\s-]{7,}\d/g, '[REDACTED_PHONE]');
}
