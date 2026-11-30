/** Convert image sources to data URLs so html-to-image can rasterize without CORS/taint issues. */
export async function blobOrUrlToDataUrl(src: string): Promise<string> {
  if (src.startsWith('data:')) return src;

  const response = await fetch(src);
  if (!response.ok) {
    throw new Error(`Could not load image for export (${response.status}).`);
  }

  const blob = await response.blob();
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onerror = () => reject(new Error('Could not read image for export.'));
    reader.onload = () => {
      if (typeof reader.result !== 'string') {
        reject(new Error('Could not read image for export.'));
        return;
      }
      resolve(reader.result);
    };
    reader.readAsDataURL(blob);
  });
}

export async function embedImagesAsDataUrl(root: HTMLElement): Promise<void> {
  const images = [...root.querySelectorAll('img')];
  await Promise.all(
    images.map(async (img) => {
      const src = img.getAttribute('src')?.trim();
      if (!src || src.startsWith('data:')) return;
      try {
        img.setAttribute('src', await blobOrUrlToDataUrl(src));
      } catch (error) {
        const hint =
          src.startsWith('blob:') || src.startsWith('http')
            ? ' Re-upload the talk or sponsor image as a local file, or remove it.'
            : '';
        throw new Error(
          `${error instanceof Error ? error.message : 'Image embed failed.'}${hint}`,
          { cause: error },
        );
      }
    }),
  );
}