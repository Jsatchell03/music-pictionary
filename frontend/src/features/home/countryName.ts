/**
 * Country name in the device locale from an ISO region code. Countries come from the server;
 * this only formats them. Falls back to the code where Intl.DisplayNames isn't available.
 */
export function countryName(regionCode: string): string {
  try {
    return new Intl.DisplayNames(undefined, { type: 'region', style: 'short' }).of(regionCode) ?? regionCode;
  } catch {
    return regionCode;
  }
}
