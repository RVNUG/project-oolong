import { forwardRef } from 'react';
import starLogo from '@site-images/roanoke-star-128-logo.png';
import type { FlyerDraft } from '../types';
import { FlyerTalkImage } from './FlyerTalkImage';
import { QrCode } from './QrCode';

interface FlyerPageProps {
  draft: FlyerDraft;
  talkImageEditable?: boolean;
  onTalkImageSizeChange?: (maxWidthPct: number, maxHeightIn: number) => void;
}

function extrasList(extras: string): string[] {
  return extras
    .split(/\n|;/)
    .map((line) => line.replace(/^\s*[-•*]\s*/, '').trim())
    .filter(Boolean);
}

export const FlyerPage = forwardRef<HTMLElement, FlyerPageProps>(function FlyerPage(
  { draft, talkImageEditable, onTalkImageSizeChange },
  ref,
) {
  const bullets = extrasList(draft.extras);
  const hasMeetingDetails =
    Boolean(draft.takeaway.trim()) ||
    Boolean(draft.description.trim()) ||
    bullets.length > 0;

  return (
    <article ref={ref} className="flyer-page">
      <header className="flyer-brand">
        <img src={starLogo} alt="" className="flyer-star" width={36} height={36} />
        <div>
          <p className="flyer-eyebrow">RVNUG PRESENTS</p>
          <p className="flyer-group">Roanoke Valley .NET User Group</p>
        </div>
      </header>

      <div className="flyer-rule" aria-hidden="true" />

      <h1 className="flyer-title">{draft.title || 'Talk title'}</h1>

      <FlyerTalkImage
        draft={draft}
        editable={talkImageEditable}
        onSizeChange={onTalkImageSizeChange}
      />

      {hasMeetingDetails && (
        <section className="flyer-meeting">
          <h2 className="flyer-meeting-label">Meeting details</h2>
          {draft.takeaway.trim() && <p className="flyer-takeaway">{draft.takeaway.trim()}</p>}
          {draft.description.trim() && (
            <p className="flyer-description">{draft.description.trim()}</p>
          )}
          {bullets.length > 0 && (
            <ul className="flyer-extras">
              {bullets.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          )}
        </section>
      )}

      {(draft.speakerName.trim() || draft.speakerRole.trim()) && (
        <div className="flyer-speaker">
          {draft.speakerName.trim() && <p className="flyer-speaker-name">{draft.speakerName.trim()}</p>}
          {draft.speakerRole.trim() && (
            <p className="flyer-speaker-role">{draft.speakerRole.trim()}</p>
          )}
        </div>
      )}

      <div className="flyer-spacer" aria-hidden="true" />

      <footer className="flyer-footer">
        <div className="flyer-footer-main">
          <div className="flyer-logistics">
            {draft.dateTimeLine.trim() && (
              <p className="flyer-datetime">{draft.dateTimeLine.trim()}</p>
            )}
            {draft.venueName.trim() && <p className="flyer-venue">{draft.venueName.trim()}</p>}
            {draft.venueAddress.trim() && (
              <p className="flyer-address">{draft.venueAddress.trim()}</p>
            )}
            {draft.welcomeLine.trim() && (
              <p className="flyer-welcome">{draft.welcomeLine.trim()}</p>
            )}
          </div>

          <div className="flyer-rsvp">
            <QrCode url={draft.qrUrl} size={72} className="flyer-qr" />
            <div className="flyer-rsvp-copy">
              <p>See details &amp; RSVP</p>
              <p className="flyer-rsvp-url">rvnug.org</p>
            </div>
          </div>
        </div>

        {draft.showSponsor && (draft.sponsorName.trim() || draft.sponsorLogoUrl.trim()) && (
          <div className="flyer-sponsor">
            {draft.sponsorLogoUrl.trim() && (
              <img
                src={draft.sponsorLogoUrl.trim()}
                alt=""
                className="flyer-sponsor-logo"
              />
            )}
            {draft.sponsorName.trim() && (
              <span className="flyer-sponsor-name">{draft.sponsorName.trim()}</span>
            )}
          </div>
        )}
      </footer>
    </article>
  );
});
