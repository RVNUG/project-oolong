/** Remove common Meetup location/format prefixes from event names. */
export function cleanEventTitle(name: string): string {
  return (name ?? '')
    .replace(
      /^(in\s*person|online|hybrid)\s*[-–—:]?\s*(roanoke|salem)?\s*[-–—:]?\s*/i,
      '',
    )
    .trim();
}

