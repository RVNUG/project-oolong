export function defaultQrUrl(eventId: string, meetupLink: string): string {
  const id = eventId?.trim();
  if (id) {
    return `https://rvnug.org/event/${encodeURIComponent(id)}`;
  }
  const link = meetupLink?.trim();
  if (link) {
    return link;
  }
  return 'https://rvnug.org';
}
