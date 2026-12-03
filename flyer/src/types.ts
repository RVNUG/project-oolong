import {
  TALK_IMAGE_HEIGHT_IN_DEFAULT,
  TALK_IMAGE_WIDTH_PCT_DEFAULT,
} from './utils/talkImageSize';

export interface MeetupVenue {
  name: string;
  city: string;
  address_1?: string;
  state?: string;
  zip?: string;
  country?: string;
}

export interface MeetupEvent {
  id: string;
  name: string;
  local_date: string;
  local_time: string;
  venue?: MeetupVenue;
  is_online: boolean;
  is_upcoming?: boolean;
  description: string;
  link: string;
  status?: string;
}

export interface EventsPayload {
  events: MeetupEvent[];
}

export interface FlyerDraft {
  title: string;
  /** Optional image (object URL or remote URL) shown between title and meeting details on the flyer. */
  talkImageUrl: string;
  talkImageMaxWidthPct: number;
  talkImageMaxHeightIn: number;
  takeaway: string;
  description: string;
  extras: string;
  speakerName: string;
  speakerRole: string;
  dateTimeLine: string;
  venueName: string;
  venueAddress: string;
  welcomeLine: string;
  qrUrl: string;
  showSponsor: boolean;
  sponsorName: string;
  sponsorLogoUrl: string;
}

export function emptyDraft(): FlyerDraft {
  return {
    title: '',
    talkImageUrl: '',
    talkImageMaxWidthPct: TALK_IMAGE_WIDTH_PCT_DEFAULT,
    talkImageMaxHeightIn: TALK_IMAGE_HEIGHT_IN_DEFAULT,
    takeaway: '',
    description: '',
    extras: '',
    speakerName: '',
    speakerRole: '',
    dateTimeLine: '',
    venueName: '',
    venueAddress: '',
    welcomeLine: 'All experience levels welcome.',
    qrUrl: 'https://rvnug.org',
    showSponsor: false,
    sponsorName: '',
    sponsorLogoUrl: '',
  };
}
