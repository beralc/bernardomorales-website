// TFG student list for the /calendar TFG tab.
// The data lives only in the TFG_STUDENTS environment variable (never in this public repo)
// and is returned only to a signed-in, allowed user.
import { readSession } from '../lib/session.js';

const json = (body, status = 200) =>
  new Response(JSON.stringify(body), {
    status,
    headers: { 'Content-Type': 'application/json', 'Cache-Control': 'private, no-store' },
  });

export async function GET(request) {
  const session = await readSession(request, process.env.SESSION_SECRET);
  if (!session) return json({ error: 'unauthorized' }, 401);

  try {
    const students = JSON.parse(process.env.TFG_STUDENTS || '[]');
    if (!Array.isArray(students)) throw new Error('TFG_STUDENTS must be a JSON array');
    return json({ students });
  } catch {
    return json({ error: 'bad_data' }, 500);
  }
}
