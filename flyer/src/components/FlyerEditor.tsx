import type { ChangeEvent } from 'react';
import type { FlyerDraft } from '../types';

interface FlyerEditorProps {
  draft: FlyerDraft;
  onChange: (next: FlyerDraft) => void;
}

type TextKey = Exclude<keyof FlyerDraft, 'showSponsor'>;

export function FlyerEditor({ draft, onChange }: FlyerEditorProps) {
  const set =
    (key: TextKey) =>
    (e: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
      onChange({ ...draft, [key]: e.target.value });
    };

  return (
    <div className="flyer-editor">
      <label className="field">
        <span className="field-label">Talk title</span>
        <input value={draft.title} onChange={set('title')} />
      </label>

      <div className="field">
        <span className="field-label">Talk image (optional)</span>
        <p className="field-hint">
          Shown centered on the flyer above Meeting details. Use the preview resize tools
          (sliders or corner handle on the top handbill).
        </p>
        <input
          type="file"
          accept="image/*"
          onChange={(e) => {
            const file = e.target.files?.[0];
            if (!file) return;
            const objectUrl = URL.createObjectURL(file);
            onChange({ ...draft, talkImageUrl: objectUrl });
          }}
        />
        {draft.talkImageUrl.trim() && (
          <div className="talk-image-preview">
            <img src={draft.talkImageUrl} alt="" />
            <button
              type="button"
              className="btn-clear-image"
              onClick={() => onChange({ ...draft, talkImageUrl: '' })}
            >
              Remove image
            </button>
          </div>
        )}
      </div>

      <label className="field">
        <span className="field-label">Takeaway</span>
        <textarea
          rows={2}
          value={draft.takeaway}
          onChange={set('takeaway')}
          placeholder="A practical evening exploring …"
        />
      </label>

      <label className="field">
        <span className="field-label">Description (2–3 sentences)</span>
        <textarea rows={4} value={draft.description} onChange={set('description')} />
      </label>

      <label className="field">
        <span className="field-label">Extras (one per line)</span>
        <textarea
          rows={3}
          value={draft.extras}
          onChange={set('extras')}
          placeholder={"Pizza and soft drinks provided\nFree parking\nBring a laptop"}
        />
      </label>

      <div className="field-row">
        <label className="field">
          <span className="field-label">Speaker</span>
          <input value={draft.speakerName} onChange={set('speakerName')} />
        </label>
        <label className="field">
          <span className="field-label">Role / experience</span>
          <input value={draft.speakerRole} onChange={set('speakerRole')} />
        </label>
      </div>

      <label className="field">
        <span className="field-label">Date / time line</span>
        <input value={draft.dateTimeLine} onChange={set('dateTimeLine')} />
      </label>

      <label className="field">
        <span className="field-label">Venue</span>
        <input value={draft.venueName} onChange={set('venueName')} />
      </label>

      <label className="field">
        <span className="field-label">Address</span>
        <input value={draft.venueAddress} onChange={set('venueAddress')} />
      </label>

      <label className="field">
        <span className="field-label">Welcome line</span>
        <input value={draft.welcomeLine} onChange={set('welcomeLine')} />
      </label>

      <label className="field">
        <span className="field-label">QR URL</span>
        <input value={draft.qrUrl} onChange={set('qrUrl')} />
      </label>

      <label className="field field-checkbox">
        <input
          type="checkbox"
          checked={draft.showSponsor}
          onChange={(e) => onChange({ ...draft, showSponsor: e.target.checked })}
        />
        <span>Show sponsor strip</span>
      </label>

      {draft.showSponsor && (
        <>
          <label className="field">
            <span className="field-label">Sponsor name</span>
            <input value={draft.sponsorName} onChange={set('sponsorName')} />
          </label>
          <label className="field">
            <span className="field-label">Sponsor logo URL</span>
            <input value={draft.sponsorLogoUrl} onChange={set('sponsorLogoUrl')} />
          </label>
          <label className="field">
            <span className="field-label">Or choose local logo file</span>
            <input
              type="file"
              accept="image/*"
              onChange={(e) => {
                const file = e.target.files?.[0];
                if (!file) return;
                const objectUrl = URL.createObjectURL(file);
                onChange({ ...draft, sponsorLogoUrl: objectUrl });
              }}
            />
          </label>
        </>
      )}
    </div>
  );
}
