const WEEKDAYS = ['SUN', 'MON', 'TUE', 'WED', 'THU', 'FRI', 'SAT'] as const;
const MONTHS = [
  'JAN',
  'FEB',
  'MAR',
  'APR',
  'MAY',
  'JUN',
  'JUL',
  'AUG',
  'SEP',
  'OCT',
  'NOV',
  'DEC',
] as const;

/** Format Meetup local_date + local_time as `THU JUN 4  /  6:00 PM`. */
export function formatFlyerDateTime(localDate: string, localTime: string): string {
  const [y, m, d] = localDate.split('-').map(Number);
  if (!y || !m || !d) {
    return [localDate, localTime].filter(Boolean).join('  /  ');
  }

  // Interpret as local calendar date (avoid UTC shift)
  const date = new Date(y, m - 1, d);
  const weekday = WEEKDAYS[date.getDay()];
  const month = MONTHS[date.getMonth()];
  const day = date.getDate();

  const timePart = formatTime(localTime);
  if (!timePart) {
    return `${weekday} ${month} ${day}`;
  }
  return `${weekday} ${month} ${day}  /  ${timePart}`;
}

function formatTime(localTime: string): string {
  const match = /^(\d{1,2}):(\d{2})/.exec(localTime ?? '');
  if (!match) return localTime?.trim() ?? '';
  let hours = Number(match[1]);
  const minutes = match[2];
  const suffix = hours >= 12 ? 'PM' : 'AM';
  hours = hours % 12;
  if (hours === 0) hours = 12;
  return `${hours}:${minutes} ${suffix}`;
}
