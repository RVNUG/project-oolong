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
  it('preserves the cause and adds a hint when an image fails to load', async () => {
    const cause = new Error('Network failed');
    const fetchMock = vi.spyOn(globalThis, 'fetch').mockRejectedValue(cause);
    const root = document.createElement('div');
    root.innerHTML = '<img src="https://example.com/image.png">';

    try {
      await expect(embedImagesAsDataUrl(root)).rejects.toMatchObject({
        message: 'Network failed Re-upload the talk or sponsor image as a local file, or remove it.',
        cause,
      });
    } finally {
      fetchMock.mockRestore();
    }
  });
});