import type { RefObject } from 'react';
import type { FlyerDraft } from '../types';
import { FlyerPage } from './FlyerPage';

interface FlyerSheetProps {
  draft: FlyerDraft;
  previewTalkImageTools?: boolean;
  onTalkImageSizeChange?: (maxWidthPct: number, maxHeightIn: number) => void;
  exportHandbillRef?: RefObject<HTMLElement | null>;
}

/** US Letter sheet with two identical half-page flyers and a cut guide. */
export function FlyerSheet({
  draft,
  previewTalkImageTools,
  onTalkImageSizeChange,
  exportHandbillRef,
}: FlyerSheetProps) {
  return (
    <div className="flyer-sheet">
      <FlyerPage
        ref={exportHandbillRef}
        draft={draft}
        talkImageEditable={previewTalkImageTools}
        onTalkImageSizeChange={onTalkImageSizeChange}
      />
      <div className="flyer-cut" aria-hidden="true">
        <span className="flyer-cut-label">✂ Cut here</span>
      </div>
      <FlyerPage draft={draft} />
    </div>
  );
}
