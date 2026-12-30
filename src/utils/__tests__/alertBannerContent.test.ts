import { describe, it, expect } from 'vitest';
import {
  buildHolidayGreetingAlertBannerProps,
  buildHolidayMeetupAlertBannerProps,
  resolveHomeAlertBannerProps
} from '../alertBannerContent';
import { MeetupEvent } from '../../types';

const holidayMeetup: MeetupEvent = {
  id: 'e-317304849',
  name: 'In Person-Roanoke: December Meetup at Buffalo Wild Wings near Valley View Mall',
  local_date: '2026-12-03',
  local_time: '18:00',
  description: 'December meetup',
  link: 'https://www.meetup.com/roanoke-valley-net-user-group/events/317304849/',
  is_online: false,
  is_upcoming: true,
  venue: {
    name: 'Buffalo Wild Wings near Valley View Mall',
    address_1: '4869 Valley View Blvd NW',
    city: 'Roanoke',
    state: 'VA',
    country: 'us',
    zip: ''
  }
};

describe('buildHolidayMeetupAlertBannerProps', () => {
  it('maps Meetup event fields to holiday banner props', () => {
    const props = buildHolidayMeetupAlertBannerProps(holidayMeetup);

    expect(props.variant).toBe('holiday');
    expect(props.badge).toBe('Holiday meetup');
    expect(props.title).toContain('Buffalo Wild Wings near Valley View Mall');
    expect(props.details).toEqual(
      expect.arrayContaining(['Thursday, December 3, 2026', '6:00 PM'])
    );
    expect(props.primaryAction).toEqual({
      label: 'Event details',
      to: '/event/e-317304849'
    });
    expect(props.secondaryAction?.href).toBe(holidayMeetup.link);
  });
});

describe('buildHolidayGreetingAlertBannerProps', () => {
  it('returns holiday greeting copy that announces the new name', () => {
    const props = buildHolidayGreetingAlertBannerProps();

    expect(props.variant).toBe('holiday');
    expect(props.badge).toBe('Holiday');
    expect(props.title).toBe("Happy holidays, we'll see you in the new year!");
    expect(props.description).toBe("We're also changing our name to Roanoke Valley Devs.");
    expect(props.primaryAction).toBeUndefined();
    expect(props.secondaryAction).toBeUndefined();
  });
});

describe('resolveHomeAlertBannerProps', () => {
  it('returns the holiday greeting during the seasonal window', () => {
    const props = resolveHomeAlertBannerProps({
      upcomingEvents: [holidayMeetup],
      now: new Date(2026, 11, 23)
    });

    expect(props?.title).toBe("Happy holidays, we'll see you in the new year!");
    expect(props?.description).toContain('Roanoke Valley Devs');
  });

  it('returns the holiday meetup banner outside the window when that event is upcoming', () => {
    const props = resolveHomeAlertBannerProps({
      upcomingEvents: [holidayMeetup],
      now: new Date(2026, 11, 1)
    });

    expect(props?.badge).toBe('Holiday meetup');
    expect(props?.title).toContain('Buffalo Wild Wings');
  });

  it('returns null outside the window when no featured holiday meetup is upcoming', () => {
    expect(
      resolveHomeAlertBannerProps({
        upcomingEvents: [],
        now: new Date(2027, 0, 8)
      })
    ).toBeNull();
  });
});