// Verifies a Google Identity Services ID token and starts a session for allowed emails.
import { createRemoteJWKSet, jwtVerify } from 'jose';
import { allowedEmails, signSession, sessionCookie } from '../../lib/session.js';

const GOOGLE_JWKS = createRemoteJWKSet(new URL('https://www.googleapis.com/oauth2/v3/certs'));

const json = (body, status = 200, headers = {}) =>
  new Response(JSON.stringify(body), {
    status,
    headers: { 'Content-Type': 'application/json', 'Cache-Control': 'no-store', ...headers },
  });

export async function POST(request) {
  const { GOOGLE_CLIENT_ID, SESSION_SECRET } = process.env;
  if (!GOOGLE_CLIENT_ID || !SESSION_SECRET || allowedEmails().length === 0) {
    return json({ error: 'not_configured' }, 503);
  }

  // Same-origin only: the login page posts here with fetch().
  const origin = request.headers.get('origin');
  if (!origin || new URL(origin).host !== new URL(request.url).host) {
    return json({ error: 'bad_origin' }, 403);
  }

  let credential;
  try {
    ({ credential } = await request.json());
  } catch {
    return json({ error: 'bad_request' }, 400);
  }
  if (typeof credential !== 'string') return json({ error: 'bad_request' }, 400);

  try {
    const { payload } = await jwtVerify(credential, GOOGLE_JWKS, {
      issuer: ['https://accounts.google.com', 'accounts.google.com'],
      audience: GOOGLE_CLIENT_ID,
    });
    const email = String(payload.email || '').toLowerCase();
    if (!payload.email_verified || !allowedEmails().includes(email)) {
      return json({ error: 'not_allowed' }, 403);
    }
    const token = await signSession(email, SESSION_SECRET);
    return json({ ok: true }, 200, { 'Set-Cookie': sessionCookie(token) });
  } catch {
    return json({ error: 'invalid_token' }, 401);
  }
}
