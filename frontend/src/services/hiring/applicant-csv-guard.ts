export function sanitizeApplicantCsvCell(text: string | null | undefined): string {
  if (text == null) return '""';
  let s = String(text);
  if (s.length > 0 && '=+-@\t\r'.includes(s[0])) s = `'${s}`;
  return `"${s.replace(/"/g, '""')}"`;
}
