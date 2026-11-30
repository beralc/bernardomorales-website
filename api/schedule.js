// Fixed schedule + user-added events for the signed-in calendar.
import { readSession } from '../lib/session.js';
import { SCHEDULE, baseEntries } from '../lib/schedule.js';
import { loadEvents, loadOverrides } from '../lib/events.js';

const json = (body, status = 200) =>
  new Response(JSON.stringify(body), {
    status,
    headers: { 'Content-Type': 'application/json', 'Cache-Control': 'private, no-store' },
  });

export async function GET(request) {
  if (!(await readSession(request, process.env.SESSION_SECRET))) return json({ error: 'unauthorized' }, 401);
  let events = [];
  let overrides = {};
  let eventsError = false;
  try {
    [events, overrides] = await Promise.all([loadEvents(), loadOverrides()]);
  } catch {
    eventsError = true; // the fixed schedule still loads if Blob is unavailable
  }
  return json({ schedule: SCHEDULE, entries: baseEntries(), overrides, events, eventsError });
}
