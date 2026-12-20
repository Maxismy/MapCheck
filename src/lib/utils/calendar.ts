export interface RecheckReminderInput {
  shopName: string;
  score: number;
  returnUrl: string;
  nowMs?: number;
  daysAhead?: number;
}

function pad2(n: number): string {
  return String(n).padStart(2, '0');
}

function formatUtcIcsTimestamp(date: Date): string {
  return (
    `${date.getUTCFullYear()}` +
    `${pad2(date.getUTCMonth() + 1)}` +
    `${pad2(date.getUTCDate())}T` +
    `${pad2(date.getUTCHours())}` +
    `${pad2(date.getUTCMinutes())}` +
    `${pad2(date.getUTCSeconds())}Z`
  );
}

function computeReminderWindow(
  nowMs = Date.now(),
  daysAhead = 30,
): { start: Date; end: Date; stamp: Date } {
  const safeDays = Math.max(1, Math.min(365, Math.round(daysAhead)));
  const start = new Date(nowMs);
  start.setDate(start.getDate() + safeDays);
  start.setHours(10, 0, 0, 0);

  const end = new Date(start.getTime() + 15 * 60 * 1000);
  return { start, end, stamp: new Date(nowMs) };
}

function escapeIcsText(raw: string): string {
  return raw
    .replace(/\\/g, '\\\\')
    .replace(/;/g, '\\;')
    .replace(/,/g, '\\,')
    .replace(/\r?\n/g, '\\n');
}

/**
 * Builds a zero-backend Google Calendar "Add event" URL 30 days from now.
 */
export function buildGoogleCalendarReminderUrl(input: RecheckReminderInput): string {
  const { start, end } = computeReminderWindow(input.nowMs, input.daysAhead);
  const title = `Re-check ${input.shopName} on MapCheck`;
  const details = [
    `Previous MapCheck score: ${input.score}/100.`,
    `Re-run your free checkup to track rating, photo, and review progress:`,
    input.returnUrl,
  ].join('\n');

  const params = new URLSearchParams({
    action: 'TEMPLATE',
    text: title,
    dates: `${formatUtcIcsTimestamp(start)}/${formatUtcIcsTimestamp(end)}`,
    details,
  });

  return `https://calendar.google.com/calendar/render?${params.toString()}`;
}

function fnv1aHex(text: string): string {
  let hash = 0x811c9dc5;
  for (let i = 0; i < text.length; i++) {
    hash ^= text.charCodeAt(i);
    hash = Math.imul(hash, 0x01000193);
  }
  return (hash >>> 0).toString(16).padStart(8, '0');
}

/**
 * Builds a standalone RFC 5545 .ics calendar reminder for offline download.
 */
export function buildRecheckIcsContent(input: RecheckReminderInput): string {
  const { start, end, stamp } = computeReminderWindow(input.nowMs, input.daysAhead);
  const summary = escapeIcsText(`Re-check ${input.shopName} on MapCheck`);
  const description = escapeIcsText(
    `Previous MapCheck score: ${input.score}/100.\nRe-check link: ${input.returnUrl}`,
  );
  const shopHash = fnv1aHex(`${input.shopName}\n${input.returnUrl}`);
  const uid = `mapcheck-recheck-${formatUtcIcsTimestamp(start)}-${shopHash}@mapcheck.local`;

  return [
    'BEGIN:VCALENDAR',
    'VERSION:2.0',
    'PRODID:-//MapCheck//Re-Check Reminder//EN',
    'CALSCALE:GREGORIAN',
    'BEGIN:VEVENT',
    `UID:${uid}`,
    `DTSTAMP:${formatUtcIcsTimestamp(stamp)}`,
    `DTSTART:${formatUtcIcsTimestamp(start)}`,
    `DTEND:${formatUtcIcsTimestamp(end)}`,
    `SUMMARY:${summary}`,
    `DESCRIPTION:${description}`,
    'END:VEVENT',
    'END:VCALENDAR',
    '',
  ].join('\r\n');
}
