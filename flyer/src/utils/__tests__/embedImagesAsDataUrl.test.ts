import { describe, expect, it } from 'vitest';
import { blobOrUrlToDataUrl } from '../embedImagesAsDataUrl';

describe('blobOrUrlToDataUrl', () => {
  it('returns data URLs unchanged', async () => {
    const dataUrl = 'data:image/png;base64,abcd';
    await expect(blobOrUrlToDataUrl(dataUrl)).resolves.toBe(dataUrl);
  });
});