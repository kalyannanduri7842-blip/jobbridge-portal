export function isValidOfferAcceptanceToken(token: string, currentIsoDate: string): boolean {
  const parts = token.trim().split('|');
  if (parts.length !== 4 || parts[0] !== 'JBO1') return false;
  if (!/^APP-\d{4,10}$/.test(parts[1]) || !/^\d{4}-\d{2}-\d{2}$/.test(parts[2]) || !/^[a-f0-9]{16}$/.test(parts[3])) {
    return false;
  }
  return parts[2] >= currentIsoDate;
}
