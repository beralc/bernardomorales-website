// Move, edit or cancel a fixed class (PUT), or restore it to the original (DELETE ?id=).
import { guardMutation } from '../lib/session.js';
import { baseEntries } from '../lib/schedule.js';
import { loadOverrides, saveOverrides, validateOverride } from '../lib/events.js';

const json = (body, status = 200) =>
  new Response(JSON.stringify(body), { status, headers: { 'Content-Type': 'application/json', 'Cache-Control': 'private, no-store' } });

const validIds = () => new Set(baseEntries().map((e) => e.id));

export async function PUT(request) {
  const denied = await guardMutation(request);
  if (denied) return denied;
  let input;
  try {
    input = await request.json();
  } catch {
    return json({ error: 'Petición no válida.' }, 400);
  }
  let ov;
  try {
    ov = validateOverride(input || {}, validIds());
  } catch (e) {
    return json({ error: e.message }, 400);
  }
  const overrides = await loadOverrides();
  overrides[input.id] = { ...ov, updatedAt: new Date().toISOString() };
  await saveOverrides(overrides);
  return json({ overrides });
}

export async function DELETE(request) {
  const denied = await guardMutation(request);
  if (denied) return denied;
  const id = new URL(request.url).searchParams.get('id');
  if (!id || !validIds().has(id)) return json({ error: 'Esa clase no existe.' }, 400);
  const overrides = await loadOverrides();
  delete overrides[id];
  await saveOverrides(overrides);
  return json({ overrides });
}
