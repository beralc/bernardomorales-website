// Signed session cookie shared by middleware.js (Edge) and the /api functions (Node).
// Format: base64url(JSON payload) + "." + base64url(HMAC-SHA256(payload, SESSION_SECRET))
// Uses Web Crypto only, so it runs in both runtimes.

export const COOKIE = 'cal_session';
export const MAX_AGE = 60 * 60 * 24 * 30; // 30 days

const enc = new TextEncoder();

const b64url = (bytes) => {
  let s = '';
  for (const b of new Uint8Array(bytes)) s += String.fromCharCode(b);
  return btoa(s).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
};

const fromB64url = (str) => {
  const s = atob(str.replace(/-/g, '+').replace(/_/g, '/') + '==='.slice((str.length + 3) % 4));
  return Uint8Array.from(s, (c) => c.charCodeAt(0));
};

async function key(secret) {
  return crypto.subtle.importKey('raw', enc.encode(secret), { name: 'HMAC', hash: 'SHA-256' }, false, ['sign', 'verify']);
}

export async function signSession(email, secret) {
  if (!secret || secret.length < 32) throw new Error('SESSION_SECRET missing or too short');
  const payload = b64url(enc.encode(JSON.stringify({ email, exp: Math.floor(Date.now() / 1000) + MAX_AGE })));
  const sig = await crypto.subtle.sign('HMAC', await key(secret), enc.encode(payload));
  return `${payload}.${b64url(sig)}`;
}

// Returns the session payload, or null if missing, tampered, expired or not configured.
export async function readSession(request, secret) {
  if (!secret || secret.length < 32) return null;
  const cookie = request.headers.get('cookie') || '';
  const raw = cookie.split(/;\s*/).find((c) => c.startsWith(`${COOKIE}=`))?.slice(COOKIE.length + 1);
  if (!raw || !raw.includes('.')) return null;
  const [payload, sig] = raw.split('.');
  try {
    const ok = await crypto.subtle.verify('HMAC', await key(secret), fromB64url(sig), enc.encode(payload));
    if (!ok) return null;
    const data = JSON.parse(new TextDecoder().decode(fromB64url(payload)));
    if (!data.exp || data.exp < Math.floor(Date.now() / 1000)) return null;
    if (!allowedEmails().includes(String(data.email).toLowerCase())) return null; // revoking an email ends its sessions
    return data;
  } catch {
    return null;
  }
}

export function allowedEmails() {
  return (process.env.ALLOWED_EMAILS || '')
    .split(',')
    .map((e) => e.trim().toLowerCase())
    .filter(Boolean);
}

// Secret token for the Google Calendar subscription URL, derived from SESSION_SECRET so no
// extra secret is needed. Change ICS_TOKEN_VERSION (env) and redeploy to revoke an old link.
export async function icsToken(secret) {
  if (!secret || secret.length < 32) return null;
  const v = process.env.ICS_TOKEN_VERSION || '1';
  const sig = await crypto.subtle.sign('HMAC', await key(secret), enc.encode(`ics-feed:v${v}`));
  return b64url(sig).slice(0, 32);
}

export function sameToken(a, b) {
  if (typeof a !== 'string' || typeof b !== 'string' || a.length !== b.length) return false;
  let diff = 0;
  for (let i = 0; i < a.length; i++) diff |= a.charCodeAt(i) ^ b.charCodeAt(i);
  return diff === 0;
}

export function sessionCookie(value, maxAge = MAX_AGE) {
  return `${COOKIE}=${value}; Path=/; HttpOnly; Secure; SameSite=Lax; Max-Age=${maxAge}`;
}

// For state-changing API routes: signed-in owner and same-origin request, else an error Response.
export async function guardMutation(request) {
  const json = (body, status) => new Response(JSON.stringify(body), { status, headers: { 'Content-Type': 'application/json', 'Cache-Control': 'private, no-store' } });
  if (!(await readSession(request, process.env.SESSION_SECRET))) return json({ error: 'unauthorized' }, 401);
  const origin = request.headers.get('origin');
  if (!origin || new URL(origin).host !== new URL(request.url).host) return json({ error: 'bad_origin' }, 403);
  return null;
}
