// Returns the private Google Calendar subscription URL to the signed-in user.
import { readSession, icsToken } from '../lib/session.js';

export async function GET(request) {
  const json = (body, status = 200) =>
    new Response(JSON.stringify(body), { status, headers: { 'Content-Type': 'application/json', 'Cache-Control': 'private, no-store' } });
  if (!(await readSession(request, process.env.SESSION_SECRET))) return json({ error: 'unauthorized' }, 401);
  const token = await icsToken(process.env.SESSION_SECRET);
  const base = new URL(request.url).origin;
  return json({ url: `${base}/api/ics?token=${token}` });
}
