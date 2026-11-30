// Google Calendar subscription feed: /api/ics?token=…
// Google cannot send the login cookie, so this URL is protected by a secret token instead.
import { icsToken, sameToken } from '../lib/session.js';
import { buildIcs } from '../lib/ics.js';
import { loadEvents, loadOverrides } from '../lib/events.js';

export async function GET(request) {
  const expected = await icsToken(process.env.SESSION_SECRET);
  const given = new URL(request.url).searchParams.get('token') || '';
  if (!expected || !sameToken(given, expected)) {
    return new Response('Not found', { status: 404, headers: { 'Cache-Control': 'no-store' } });
  }
  let events = [];
  let overrides = {};
  try {
    [events, overrides] = await Promise.all([loadEvents(), loadOverrides()]);
  } catch {
    // still serve the fixed schedule
  }
  return new Response(buildIcs(events, overrides), {
    headers: {
      'Content-Type': 'text/calendar; charset=utf-8',
      'Content-Disposition': 'inline; filename="calendario-docente.ics"',
      'Cache-Control': 'private, no-store',
      'X-Robots-Tag': 'noindex',
    },
  });
}
