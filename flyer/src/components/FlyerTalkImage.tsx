import {
  useCallback,
  useEffect,
  useRef,
  useState,
  type CSSProperties,
  type PointerEvent as ReactPointerEvent,
} from 'react';
import type { FlyerDraft } from '../types';
import {
  clampTalkImageHeightIn,
  clampTalkImageWidthPct,
  getPreviewFrameScale,
  TALK_IMAGE_HEIGHT_IN_MAX,
  TALK_IMAGE_HEIGHT_IN_MIN,
  TALK_IMAGE_WIDTH_PCT_MAX,
  TALK_IMAGE_WIDTH_PCT_MIN,
} from '../utils/talkImageSize';

const PX_PER_INCH = 96;

interface FlyerTalkImageProps {
  draft: FlyerDraft;
  editable?: boolean;
  onSizeChange?: (maxWidthPct: number, maxHeightIn: number) => void;
}

export function FlyerTalkImage({ draft, editable, onSizeChange }: FlyerTalkImageProps) {
  const src = draft.talkImageUrl.trim();
  const widthPct = draft.talkImageMaxWidthPct;
  const heightIn = draft.talkImageMaxHeightIn;

  const updateSize = useCallback(
    (nextWidthPct: number, nextHeightIn: number) => {
      onSizeChange?.(
        clampTalkImageWidthPct(nextWidthPct),
        clampTalkImageHeightIn(nextHeightIn),
      );
    },
    [onSizeChange],
  );

  const dragRef = useRef<{
    startX: number;
    startY: number;
    startWidthPct: number;
    startHeightIn: number;
    scale: number;
    containerWidthPx: number;
  } | null>(null);

  const frameRef = useRef<HTMLDivElement>(null);
  const [toolbarOpen, setToolbarOpen] = useState(false);

  useEffect(() => {
    const onMove = (e: PointerEvent) => {
      const drag = dragRef.current;
      if (!drag) return;
      const dx = (e.clientX - drag.startX) / drag.scale;
      const dy = (e.clientY - drag.startY) / drag.scale;
      const widthDeltaPct = (dx / drag.containerWidthPx) * 100;
      const heightDeltaIn = dy / PX_PER_INCH;
      updateSize(drag.startWidthPct + widthDeltaPct, drag.startHeightIn + heightDeltaIn);
    };

    const onUp = () => {
      dragRef.current = null;
    };

    window.addEventListener('pointermove', onMove);
    window.addEventListener('pointerup', onUp);
    window.addEventListener('pointercancel', onUp);
    return () => {
      window.removeEventListener('pointermove', onMove);
      window.removeEventListener('pointerup', onUp);
      window.removeEventListener('pointercancel', onUp);
    };
  }, [updateSize]);

  const startResize = (e: ReactPointerEvent<HTMLButtonElement>) => {
    if (!editable || !frameRef.current) return;
    e.preventDefault();
    e.stopPropagation();
    const container = frameRef.current.closest('.flyer-talk-image');
    const containerWidthPx = container?.getBoundingClientRect().width ?? frameRef.current.offsetWidth;
    dragRef.current = {
      startX: e.clientX,
      startY: e.clientY,
      startWidthPct: widthPct,
      startHeightIn: heightIn,
      scale: getPreviewFrameScale(),
      containerWidthPx: containerWidthPx / getPreviewFrameScale(),
    };
    (e.target as HTMLElement).setPointerCapture?.(e.pointerId);
  };

  if (!src) return null;

  return (
    <div
      className={`flyer-talk-image${editable ? ' flyer-talk-image--editable' : ''}`}
      style={
        {
          '--talk-image-max-width': `${widthPct}%`,
          '--talk-image-max-height': `${heightIn}in`,
        } as CSSProperties
      }
    >
      {editable && (
        <div className="flyer-talk-image-tools no-print">
          <button
            type="button"
            className="flyer-talk-image-tools-toggle"
            onClick={() => setToolbarOpen((open) => !open)}
            aria-expanded={toolbarOpen}
          >
            Resize image
          </button>
          {toolbarOpen && (
            <div className="flyer-talk-image-toolbar" role="group" aria-label="Talk image size">
              <label className="flyer-talk-image-control">
                <span>Width {widthPct}%</span>
                <input
                  type="range"
                  min={TALK_IMAGE_WIDTH_PCT_MIN}
                  max={TALK_IMAGE_WIDTH_PCT_MAX}
                  value={widthPct}
                  onChange={(ev) => updateSize(Number(ev.target.value), heightIn)}
                />
              </label>
              <label className="flyer-talk-image-control">
                <span>Height {heightIn.toFixed(2)} in</span>
                <input
                  type="range"
                  min={TALK_IMAGE_HEIGHT_IN_MIN}
                  max={TALK_IMAGE_HEIGHT_IN_MAX}
                  step={0.05}
                  value={heightIn}
                  onChange={(ev) => updateSize(widthPct, Number(ev.target.value))}
                />
              </label>
            </div>
          )}
        </div>
      )}

      <div ref={frameRef} className="flyer-talk-image-frame">
        <img src={src} alt="" draggable={false} />
        {editable && (
          <button
            type="button"
            className="flyer-talk-image-handle no-print"
            aria-label="Drag to resize talk image"
            onPointerDown={startResize}
          />
        )}
      </div>
    </div>
  );
}