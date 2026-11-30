import { describe, expect, it } from 'vitest';
import {
  clampTalkImageHeightIn,
  clampTalkImageWidthPct,
  TALK_IMAGE_HEIGHT_IN_DEFAULT,
  TALK_IMAGE_WIDTH_PCT_DEFAULT,
} from '../talkImageSize';

describe('clampTalkImageWidthPct', () => {
  it('clamps to configured bounds', () => {
    expect(clampTalkImageWidthPct(TALK_IMAGE_WIDTH_PCT_DEFAULT)).toBe(72);
    expect(clampTalkImageWidthPct(5)).toBe(20);
    expect(clampTalkImageWidthPct(150)).toBe(100);
  });
});

describe('clampTalkImageHeightIn', () => {
  it('clamps to configured bounds', () => {
    expect(clampTalkImageHeightIn(TALK_IMAGE_HEIGHT_IN_DEFAULT)).toBe(1.15);
    expect(clampTalkImageHeightIn(0.1)).toBe(0.35);
    expect(clampTalkImageHeightIn(5)).toBe(2.25);
  });
});