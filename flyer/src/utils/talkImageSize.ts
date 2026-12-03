export const TALK_IMAGE_WIDTH_PCT_DEFAULT = 72;
export const TALK_IMAGE_HEIGHT_IN_DEFAULT = 1.15;
export const TALK_IMAGE_WIDTH_PCT_MIN = 20;
export const TALK_IMAGE_WIDTH_PCT_MAX = 100;
export const TALK_IMAGE_HEIGHT_IN_MIN = 0.35;
export const TALK_IMAGE_HEIGHT_IN_MAX = 2.25;

export function clampTalkImageWidthPct(value: number): number {
  return Math.min(TALK_IMAGE_WIDTH_PCT_MAX, Math.max(TALK_IMAGE_WIDTH_PCT_MIN, Math.round(value)));
}

export function clampTalkImageHeightIn(value: number): number {
  const clamped = Math.min(TALK_IMAGE_HEIGHT_IN_MAX, Math.max(TALK_IMAGE_HEIGHT_IN_MIN, value));
  return Math.round(clamped * 100) / 100;
}

export function getPreviewFrameScale(): number {
  const frame = document.querySelector('.preview-frame');
  if (!(frame instanceof HTMLElement) || frame.offsetWidth === 0) return 1;
  return frame.getBoundingClientRect().width / frame.offsetWidth;
}