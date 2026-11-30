import { describe, expect, it } from 'vitest';
import type { MeetupEvent } from '../../types';
import { cleanEventTitle } from '../cleanEventTitle';
import { mapEventToDraft } from '../mapEventToDraft';
import { extractSentences, stripMarkdownLight } from '../stripMarkdownLight';

const sample: MeetupEvent = {
  id: 'ep-314708242',
  name: 'In Person-Salem: presentation by David Bates',
  local_date: '2026-06-04',
  local_time: '18:00',
  description:
    '**From Code to Magic.** Have you ever seen a kid interact with something new? That spark of magic. Pizza and soft drinks will be provided.',
  link: 'https://www.meetup.com/roanoke-valley-net-user-group/events/314708242/',
  is_online: false,
  is_upcoming: false,
  venue: {
    name: 'Medeco Security Locks Inc',
    address_1: '3625 Alleghany Dr',
    city: 'Salem',
    state: 'VA',
  },
};

describe('cleanEventTitle', () => {
  it('strips in-person location prefixes', () => {
    expect(cleanEventTitle(sample.name)).toBe('presentation by David Bates');
  });
});

describe('stripMarkdownLight / extractSentences', () => {
  it('removes bold markers and keeps text', () => {
    expect(stripMarkdownLight('**Hello** world')).toBe('Hello world');
  });

  it('extracts up to three sentences', () => {
    const text = 'One. Two. Three. Four.';
    expect(extractSentences(text, 3)).toBe('One. Two. Three.');
  });
});

describe('mapEventToDraft', () => {
  it('maps Meetup fields into an editable flyer draft', () => {
    const draft = mapEventToDraft(sample);
    expect(draft.title).toBe('presentation by David Bates');
    expect(draft.talkImageUrl).toBe('');
    expect(draft.talkImageMaxWidthPct).toBe(72);
    expect(draft.talkImageMaxHeightIn).toBe(1.15);
    expect(draft.takeaway).toBe('');
    expect(draft.description).toContain('From Code to Magic');
    expect(draft.extras).toBe('');
    expect(draft.speakerName).toBe('');
    expect(draft.dateTimeLine).toBe('THU JUN 4  /  6:00 PM');
    expect(draft.venueName).toBe('Medeco Security Locks Inc');
    expect(draft.venueAddress).toBe('3625 Alleghany Dr, Salem, VA');
    expect(draft.welcomeLine).toBe('All experience levels welcome.');
    expect(draft.qrUrl).toBe('https://rvnug.org/event/ep-314708242');
    expect(draft.showSponsor).toBe(false);
  });
});
