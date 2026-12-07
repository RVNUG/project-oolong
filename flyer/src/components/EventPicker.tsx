import type { MeetupEvent } from '../types';

interface EventPickerProps {
  events: MeetupEvent[];
  selectedId: string;
  onSelect: (eventId: string) => void;
  disabled?: boolean;
}

function sortEvents(events: MeetupEvent[]): MeetupEvent[] {
  return [...events].sort((a, b) => {
    const au = a.is_upcoming ? 0 : 1;
    const bu = b.is_upcoming ? 0 : 1;
    if (au !== bu) return au - bu;
    return (b.local_date + b.local_time).localeCompare(a.local_date + a.local_time);
  });
}

export function EventPicker({ events, selectedId, onSelect, disabled }: EventPickerProps) {
  const sorted = sortEvents(events);

  return (
    <label className="field">
      <span className="field-label">Event</span>
      <select
        value={selectedId}
        disabled={disabled || sorted.length === 0}
        onChange={(e) => onSelect(e.target.value)}
      >
        <option value="">Select an event…</option>
        {sorted.map((event) => (
          <option key={event.id} value={event.id}>
            {event.is_upcoming ? '● ' : ''}
            {event.local_date} — {event.name}
          </option>
        ))}
      </select>
    </label>
  );
}
