import { emptyDraft, type FlyerDraft, type MeetupEvent } from '../types';
import { cleanEventTitle } from './cleanEventTitle';
import { defaultQrUrl } from './defaultQrUrl';
import { formatFlyerDateTime } from './formatFlyerDateTime';
import { extractSentences, stripMarkdownLight } from './stripMarkdownLight';

export function formatVenueAddress(event: MeetupEvent): string {
  const v = event.venue;
  if (!v) return '';
  const line1 = v.address_1?.trim() ?? '';
  const locality = [v.city, v.state].filter(Boolean).join(', ');
  return [line1, locality].filter(Boolean).join(', ');
}

export function mapEventToDraft(event: MeetupEvent): FlyerDraft {
  const plain = stripMarkdownLight(event.description ?? '');
  return {
    ...emptyDraft(),
    title: cleanEventTitle(event.name),
    takeaway: '',
    description: extractSentences(plain, 3),
    extras: '',
    speakerName: '',
    speakerRole: '',
    dateTimeLine: formatFlyerDateTime(event.local_date, event.local_time),
    venueName: event.venue?.name?.trim() ?? '',
    venueAddress: formatVenueAddress(event),
    welcomeLine: 'All experience levels welcome.',
    qrUrl: defaultQrUrl(event.id, event.link),
    showSponsor: false,
    sponsorName: '',
    sponsorLogoUrl: '',
  };
}
