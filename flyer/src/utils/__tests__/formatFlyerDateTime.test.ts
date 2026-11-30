import { describe, expect, it } from 'vitest';
import { formatFlyerDateTime } from '../formatFlyerDateTime';

describe('formatFlyerDateTime', () => {
  it('formats weekday, month day, and 12-hour time', () => {
    expect(formatFlyerDateTime('2026-06-04', '18:00')).toBe('THU JUN 4  /  6:00 PM');
  });

  it('formats morning times with AM', () => {
    expect(formatFlyerDateTime('2026-11-21', '10:00')).toBe('SAT NOV 21  /  10:00 AM');
  });
});
