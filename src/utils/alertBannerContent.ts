import { MeetupEvent } from '../types';
import type { AlertBannerProps } from '../components/AlertBanner';
import { formatFullDate, formatTime } from './dateFormatters';
import {
  getFeaturedHolidayMeetup,
  isHolidayGreetingBannerActive
} from './eventFilters';

export const buildHolidayMeetupAlertBannerProps = (
  event: MeetupEvent
): AlertBannerProps => {
  const venueName = event.venue?.name ?? 'Buffalo Wild Wings';
  const dateLine = event.local_date ? formatFullDate(event.local_date) : undefined;
  const timeLine = event.local_time ? formatTime(event.local_time) : undefined;

  const details = [dateLine, timeLine, venueName].filter(
    (line): line is string => Boolean(line)
  );

  return {
    variant: 'holiday',
    badge: 'Holiday meetup',
    title: `Holiday gathering at ${venueName}`,
    ariaLabel: 'Upcoming holiday meetup announcement',
    details,
    primaryAction: {
      label: 'Event details',
      to: `/event/${event.id}`
    },
    secondaryAction: event.link
      ? {
          label: 'RSVP on Meetup',
          href: event.link,
          external: true
        }
      : undefined
  };
};

export const buildHolidayGreetingAlertBannerProps = (): AlertBannerProps => ({
  variant: 'holiday',
  badge: 'Holiday',
  title: "Happy holidays, we'll see you in the new year!",
  description: "We're also changing our name to Roanoke Valley Devs.",
  ariaLabel: 'Holiday greeting'
});

export const resolveHomeAlertBannerProps = ({
  upcomingEvents,
  now = new Date()
}: {
  upcomingEvents: MeetupEvent[];
  now?: Date;
}): AlertBannerProps | null => {
  if (isHolidayGreetingBannerActive(now)) {
    return buildHolidayGreetingAlertBannerProps();
  }

  const holidayMeetup = getFeaturedHolidayMeetup(upcomingEvents);
  return holidayMeetup ? buildHolidayMeetupAlertBannerProps(holidayMeetup) : null;
};