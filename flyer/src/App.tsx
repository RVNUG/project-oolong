import { useEffect, useMemo, useRef, useState } from 'react';
import { EventPicker } from './components/EventPicker';
import { FlyerEditor } from './components/FlyerEditor';
import { FlyerSheet } from './components/FlyerSheet';
import { emptyDraft, type EventsPayload, type FlyerDraft, type MeetupEvent } from './types';
import { exportHandbillPng } from './utils/exportHandbillPng';
import { flyerPngFileName } from './utils/flyerPngFileName';
import { mapEventToDraft } from './utils/mapEventToDraft';
import './styles/app.css';
import './styles/flyer.css';

export default function App() {
  const [events, setEvents] = useState<MeetupEvent[]>([]);
  const [loadError, setLoadError] = useState<string | null>(null);
  const [selectedId, setSelectedId] = useState('');
  const [draft, setDraft] = useState<FlyerDraft>(emptyDraft());
  const [exportingPng, setExportingPng] = useState(false);
  const [exportError, setExportError] = useState<string | null>(null);
  const handbillExportRef = useRef<HTMLElement>(null);

  useEffect(() => {
    let cancelled = false;
    import('@site-data/events.json')
      .then((mod) => {
        if (cancelled) return;
        const payload = (mod.default ?? mod) as EventsPayload;
        setEvents(payload.events ?? []);
        setLoadError(null);
      })
      .catch((err: unknown) => {
        if (cancelled) return;
        setEvents([]);
        setLoadError(err instanceof Error ? err.message : 'Failed to load events.json');
      });
    return () => {
      cancelled = true;
    };
  }, []);

  const selectedEvent = useMemo(
    () => events.find((e) => e.id === selectedId),
    [events, selectedId],
  );

  const handleSelect = (eventId: string) => {
    setSelectedId(eventId);
    const event = events.find((e) => e.id === eventId);
    if (event) {
      setDraft(mapEventToDraft(event));
    }
  };

  const handleExportPng = async () => {
    const handbill = handbillExportRef.current;
    if (!handbill) {
      setExportError('Could not find the flyer preview to export.');
      return;
    }

    setExportingPng(true);
    setExportError(null);
    try {
      await exportHandbillPng(handbill, flyerPngFileName(draft.title));
    } catch (err: unknown) {
      const message =
        err instanceof Error ? err.message : 'PNG export failed. Try a smaller image or reload.';
      setExportError(message);
    } finally {
      setExportingPng(false);
    }
  };

  return (
    <div className="app-shell">
      <aside className="panel no-print">
        <header className="panel-header">
          <h1>RVNUG Flyer</h1>
          <p>Two handbills per Letter page — cut on the dashed line.</p>
        </header>

        {loadError && (
          <p className="panel-error" role="alert">
            Could not load events: {loadError}
          </p>
        )}

        <EventPicker
          events={events}
          selectedId={selectedId}
          onSelect={handleSelect}
          disabled={events.length === 0}
        />

        <FlyerEditor draft={draft} onChange={setDraft} />

        <div className="panel-actions">
          <button
            type="button"
            className="btn-print"
            onClick={() => window.print()}
            title="In the print dialog, set paper to Letter and margins to None"
          >
            Print / Save PDF
          </button>
          <button
            type="button"
            className="btn-export"
            disabled={exportingPng}
            onClick={handleExportPng}
            title="Download the top handbill as a PNG (8.5×5.5 in at 2× resolution)"
          >
            {exportingPng ? 'Exporting PNG…' : 'Export PNG (single flyer)'}
          </button>
          {exportError && (
            <p className="panel-error export-error" role="alert">
              {exportError}
            </p>
          )}
          <p className="print-hint no-print">
            Use <strong>Letter</strong> paper and <strong>margins: None</strong> so both handbills stay on one page.
          </p>
          {selectedEvent && (
            <a
              className="btn-link"
              href={selectedEvent.link}
              target="_blank"
              rel="noreferrer"
            >
              Open Meetup
            </a>
          )}
        </div>
      </aside>

      <main className="preview-pane">
        <div className="preview-frame">
          <FlyerSheet
            draft={draft}
            exportHandbillRef={handbillExportRef}
            previewTalkImageTools={!exportingPng}
            onTalkImageSizeChange={(talkImageMaxWidthPct, talkImageMaxHeightIn) =>
              setDraft((prev) => ({ ...prev, talkImageMaxWidthPct, talkImageMaxHeightIn }))
            }
          />
        </div>
      </main>
    </div>
  );
}
