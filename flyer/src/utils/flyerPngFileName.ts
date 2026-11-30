export function flyerPngFileName(title: string): string {
  const slug = (title.trim() || 'rvnug-flyer')
    .replace(/[^\w\s-]+/g, '')
    .trim()
    .replace(/\s+/g, '-')
    .replace(/-+/g, '-')
    .slice(0, 80);

  return `${slug || 'rvnug-flyer'}.png`;
}