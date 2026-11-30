// User-added calendar events, stored as one JSON file in the private Vercel Blob store.
import { get, put } from '@vercel/blob';
import { SCHEDULE } from './schedule.js';

const PATH = 'calendar/events.json';
export const MAX_EVENTS = 500;
const SUBJECTS = ['', ...Object.keys(SCHEDULE.subjects)];

export async function loadEvents() {
  const res = await get(PATH, { access: 'private', useCache: false });
  if (!res || res.statusCode !== 200) return [];
  const data = JSON.parse(await new Response(res.stream).text());
  return Array.isArray(data) ? data : [];
}

export async function saveEvents(events) {
  await put(PATH, JSON.stringify(events), {
    access: 'private',
    contentType: 'application/json',
    addRandomSuffix: false,
    allowOverwrite: true,
    cacheControlMaxAge: 60,
  });
}

// Returns a clean event or throws an Error with a user-facing message.
export function validateEvent(input) {
  const s = (v) => (typeof v === 'string' ? v.trim() : '');
  const ev = {
    title: s(input.title).slice(0, 120),
    date: s(input.date),
    start: s(input.start),
    end: s(input.end),
    subject: s(input.subject),
    note: s(input.note).slice(0, 500),
  };
  if (!ev.title) throw new Error('El título es obligatorio.');
  if (!/^\d{4}-\d{2}-\d{2}$/.test(ev.date) || Number.isNaN(Date.parse(ev.date + 'T12:00:00Z'))) throw new Error('Fecha no válida.');
  for (const t of [ev.start, ev.end]) if (t && !/^([01]\d|2[0-3]):[0-5]\d$/.test(t)) throw new Error('Hora no válida.');
  if (ev.end && !ev.start) throw new Error('Indica la hora de inicio.');
  if (ev.start && ev.end && ev.end <= ev.start) throw new Error('La hora de fin debe ser posterior al inicio.');
  if (!SUBJECTS.includes(ev.subject)) throw new Error('Asignatura no válida.');
  return ev;
}
