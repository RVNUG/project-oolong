/** Strip common Meetup markdown to plain text. */
export function stripMarkdownLight(md: string): string {
  return (md ?? '')
    .replace(/\*\*([^*]+)\*\*/g, '$1')
    .replace(/\*([^*]+)\*/g, '$1')
    .replace(/__([^_]+)__/g, '$1')
    .replace(/_([^_]+)_/g, '$1')
    .replace(/\[([^\]]+)\]\([^)]+\)/g, '$1')
    .replace(/^#{1,6}\s+/gm, '')
    .replace(/^\s*[-*+]\s+/gm, '')
    .replace(/\r\n/g, '\n')
    .replace(/\n{3,}/g, '\n\n')
    .trim();
}

/** Take the first `max` sentences from plain text. */
export function extractSentences(text: string, max: number): string {
  const cleaned = text.replace(/\s+/g, ' ').trim();
  if (!cleaned || max <= 0) return '';

  const parts = cleaned.match(/[^.!?]+[.!?]+|[^.!?]+$/g);
  if (!parts) return cleaned;

  return parts
    .slice(0, max)
    .map((s) => s.trim())
    .filter(Boolean)
    .join(' ');
}
