import type { ChallengeDay, DayState } from './types';

/**
 * Returns YYYY-MM-DD in the specified IANA timezone.
 * Falls back to local ISO date if the timezone string is invalid.
 */
export function getDateStringInTimezone(timezone: string, date = new Date()): string {
  try {
    const formatter = new Intl.DateTimeFormat('en-CA', {
      timeZone: timezone,
      year: 'numeric',
      month: '2-digit',
      day: '2-digit',
    });
    return formatter.format(date);
  } catch {
    return date.toISOString().slice(0, 10);
  }
}

/**
 * Derives day state from canonical schedule date and confirmed completions.
 * Never allows future days to be treated as submittable.
 */
export function computeDayState(
  day: ChallengeDay,
  canonicalToday: string,
  approvedCount: number,
  totalCount: number
): DayState {
  if (day.scheduled_date > canonicalToday) {
    // Allow previewing Day 1 or published future days read-only
    return day.is_published ? 'preview' : 'upcoming';
  }

  if (day.scheduled_date === canonicalToday) {
    if (totalCount > 0 && approvedCount >= totalCount) {
      return 'completed';
    }
    return 'active';
  }

  if (totalCount > 0 && approvedCount >= totalCount) {
    return 'completed';
  }
  return 'past_incomplete';
}

export function isDayEligibleForSubmission(
  scheduledDate: string,
  canonicalToday: string
): boolean {
  return scheduledDate <= canonicalToday;
}

export function formatScheduledDate(scheduledDate: string): string {
  const [y, m, d] = scheduledDate.split('-').map(Number);
  const dt = new Date(Date.UTC(y, m - 1, d));
  return new Intl.DateTimeFormat('en-GB', {
    month: 'short',
    day: 'numeric',
    timeZone: 'UTC',
  }).format(dt);
}
