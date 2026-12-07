import { describe, expect, it } from 'vitest';
import { flyerPngFileName } from '../flyerPngFileName';

describe('flyerPngFileName', () => {
  it('slugifies the talk title', () => {
    expect(flyerPngFileName('In Person-Roanoke: December Meetup')).toBe(
      'In-Person-Roanoke-December-Meetup.png',
    );
  });

  it('falls back when the title is empty', () => {
    expect(flyerPngFileName('   ')).toBe('rvnug-flyer.png');
  });
});