import { describe, expect, it } from 'vitest';
import { defaultQrUrl } from '../defaultQrUrl';

describe('defaultQrUrl', () => {
  it('prefers rvnug.org event page when id is present', () => {
    expect(defaultQrUrl('ep-314708242', 'https://www.meetup.com/group/events/1/')).toBe(
      'https://rvnug.org/event/ep-314708242',
    );
  });

  it('falls back to Meetup link when id is empty', () => {
    expect(defaultQrUrl('', 'https://www.meetup.com/group/events/1/')).toBe(
      'https://www.meetup.com/group/events/1/',
    );
  });

  it('falls back to rvnug.org when both missing', () => {
    expect(defaultQrUrl('', '')).toBe('https://rvnug.org');
  });
});
