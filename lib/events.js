// User-added calendar events, stored as one JSON file in the private Vercel Blob store.
import { get, put } from '@vercel/blob';
import { SCHEDULE } from './schedule.js';

const PATH = 'calendar/events.json';
export const MAX_EVENTS = 500;
const SUBJECTS = ['', ...Object.keys(SCHEDULE.subjects)];

async function readJson(path, fallback) {
  const res = await get(path, { access: 'private', useCache: false });
  if (!res || res.statusCode !== 200) return fallback;
  return JSON.parse(await new Response(res.stream).text());
}

async function writeJson(path, data) {
  await put(path, JSON.stringify(data), {
    access: 'private',
    contentType: 'application/json',
    addRandomSuffix: false,
    allowOverwrite: true,
    cacheControlMaxAge: 60,
  });
}

export async function loadEvents() {
  const data = await readJson(PATH, []);
  return Array.isArray(data) ? data : [];
}

export async function saveEvents(events) {
  await writeJson(PATH, events);
}

// Changes to fixed classes: { [entryId]: { date, start, end, note, cancelled, updatedAt } }
const OVERRIDES_PATH = 'calendar/overrides.json';

export async function loadOverrides() {
  const data = await readJson(OVERRIDES_PATH, {});
  return data && typeof data === 'object' && !Array.isArray(data) ? data : {};
}

export async function saveOverrides(overrides) {
  await writeJson(OVERRIDES_PATH, overrides);
}

const TIME = /^([01]\d|2[0-3]):[0-5]\d$/;
const DATE_OK = (d) => /^\d{4}-\d{2}-\d{2}$/.test(d) && !Number.isNaN(Date.parse(d + 'T12:00:00Z'));

export function validateOverride(input, validIds) {
  const s = (v) => (typeof v === 'string' ? v.trim() : '');
  const ov = { date: s(input.date), start: s(input.start), end: s(input.end), note: s(input.note).slice(0, 500), cancelled: input.cancelled === true };
  if (!validIds.has(input.id)) throw new Error('Esa clase no existe.');
  if (!DATE_OK(ov.date)) throw new Error('Fecha no válida.');
  if (!TIME.test(ov.start) || !TIME.test(ov.end)) throw new Error('Hora no válida.');
  if (ov.end <= ov.start) throw new Error('La hora de fin debe ser posterior al inicio.');
  return ov;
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
