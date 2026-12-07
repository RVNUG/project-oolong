// @vitest-environment jsdom
import { describe, expect, it, vi } from 'vitest';
import { blobOrUrlToDataUrl, embedImagesAsDataUrl } from '../embedImagesAsDataUrl';

describe('blobOrUrlToDataUrl', () => {
  it('returns data URLs unchanged', async () => {
    const dataUrl = 'data:image/png;base64,abcd';
    await expect(blobOrUrlToDataUrl(dataUrl)).resolves.toBe(dataUrl);
  });
});

describe('embedImagesAsDataUrl', () => {
  it('preserves the cause and the recovery hint when an image fails to load', async () => {
    const root = document.createElement('div');
    root.innerHTML = '<img src="https://example.com/image.png">';
    const cause = new Error('Image fetch failed.');
    const fetchMock = vi.spyOn(globalThis, 'fetch').mockRejectedValue(cause);

    try {
      await expect(embedImagesAsDataUrl(root)).rejects.toMatchObject({
        message: 'Image fetch failed. Re-upload the talk or sponsor image as a local file, or remove it.',
        cause,
      });
    } finally {
      fetchMock.mockRestore();
    }
  });
});