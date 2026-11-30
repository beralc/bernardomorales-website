// Create, update and delete user-added calendar events. Signed-in, same-origin requests only.
import { readSession } from '../lib/session.js';
import { loadEvents, saveEvents, validateEvent, MAX_EVENTS } from '../lib/events.js';

const json = (body, status = 200) =>
  new Response(JSON.stringify(body), {
    status,
    headers: { 'Content-Type': 'application/json', 'Cache-Control': 'private, no-store' },
  });

async function guard(request) {
  if (!(await readSession(request, process.env.SESSION_SECRET))) return json({ error: 'unauthorized' }, 401);
  const origin = request.headers.get('origin');
  if (!origin || new URL(origin).host !== new URL(request.url).host) return json({ error: 'bad_origin' }, 403);
  return null;
}

async function body(request) {
  try {
    return await request.json();
  } catch {
    return null;
  }
}

export async function POST(request) {
  const denied = await guard(request);
  if (denied) return denied;
  const input = await body(request);
  if (!input) return json({ error: 'Petición no válida.' }, 400);
  let ev;
  try {
    ev = validateEvent(input);
  } catch (e) {
    return json({ error: e.message }, 400);
  }
  const events = await loadEvents();
  if (events.length >= MAX_EVENTS) return json({ error: 'Has alcanzado el máximo de eventos.' }, 400);
  const created = { id: crypto.randomUUID(), ...ev, createdAt: new Date().toISOString() };
  events.push(created);
  await saveEvents(events);
  return json({ event: created, events }, 201);
}

export async function PUT(request) {
  const denied = await guard(request);
  if (denied) return denied;
  const input = await body(request);
  if (!input || typeof input.id !== 'string') return json({ error: 'Petición no válida.' }, 400);
  let ev;
  try {
    ev = validateEvent(input);
  } catch (e) {
    return json({ error: e.message }, 400);
  }
  const events = await loadEvents();
  const i = events.findIndex((e) => e.id === input.id);
  if (i < 0) return json({ error: 'Ese evento ya no existe.' }, 404);
  events[i] = { ...events[i], ...ev, updatedAt: new Date().toISOString() };
  await saveEvents(events);
  return json({ event: events[i], events });
}

export async function DELETE(request) {
  const denied = await guard(request);
  if (denied) return denied;
  const id = new URL(request.url).searchParams.get('id');
  if (!id) return json({ error: 'Petición no válida.' }, 400);
  const events = await loadEvents();
  const next = events.filter((e) => e.id !== id);
  if (next.length === events.length) return json({ error: 'Ese evento ya no existe.' }, 404);
  await saveEvents(next);
  return json({ events: next });
}
