import { toPng } from 'html-to-image';
import { embedImagesAsDataUrl } from './embedImagesAsDataUrl';

const CSS_PX_PER_INCH = 96;
const HAND_BILL_WIDTH_IN = 8.5;
const HAND_BILL_HEIGHT_IN = 5.5;

export const HAND_BILL_EXPORT_WIDTH_PX = Math.round(HAND_BILL_WIDTH_IN * CSS_PX_PER_INCH);
export const HAND_BILL_EXPORT_HEIGHT_PX = Math.round(HAND_BILL_HEIGHT_IN * CSS_PX_PER_INCH);

function shouldCaptureNode(node: Node): boolean {
  if (!(node instanceof HTMLElement)) return true;
  if (node.classList.contains('no-print')) return false;
  if (node.closest?.('.no-print')) return false;
  return true;
}

function createExportSandbox(clone: HTMLElement): HTMLDivElement {
  const sandbox = document.createElement('div');
  sandbox.setAttribute('aria-hidden', 'true');
  sandbox.style.cssText = [
    'position:fixed',
    'left:-12000px',
    'top:0',
    'z-index:-1',
    'pointer-events:none',
    `width:${HAND_BILL_EXPORT_WIDTH_PX}px`,
    `height:${HAND_BILL_EXPORT_HEIGHT_PX}px`,
    'overflow:hidden',
    'background:#faf9f6',
  ].join(';');

  clone.style.transform = 'none';
  clone.style.margin = '0';
  clone.style.width = `${HAND_BILL_WIDTH_IN}in`;
  clone.style.height = `${HAND_BILL_HEIGHT_IN}in`;
  clone.style.boxSizing = 'border-box';

  sandbox.appendChild(clone);
  document.body.appendChild(sandbox);
  return sandbox;
}

/** Rasterize a single `.flyer-page` handbill to a downloadable PNG. */
export async function exportHandbillPng(handbillRoot: HTMLElement, fileName: string): Promise<void> {
  document.documentElement.classList.add('flyer-exporting');

  const clone = handbillRoot.cloneNode(true) as HTMLElement;
  let sandbox: HTMLDivElement | null = null;

  try {
    await embedImagesAsDataUrl(clone);
    sandbox = createExportSandbox(clone);

    const dataUrl = await toPng(clone, {
      cacheBust: false,
      pixelRatio: 2,
      skipFonts: true,
      filter: shouldCaptureNode,
      backgroundColor: '#faf9f6',
    });

    const link = document.createElement('a');
    link.download = fileName;
    link.href = dataUrl;
    link.rel = 'noopener';
    link.click();
  } finally {
    sandbox?.remove();
    document.documentElement.classList.remove('flyer-exporting');
  }
}