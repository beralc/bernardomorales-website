// Vercel Routing Middleware: /calendar requires a valid Google sign-in session.
// This is the first gate; /api/tfg checks the session again before returning student data.
import { next } from '@vercel/functions';
import { readSession } from './lib/session.js';

export const config = {
  matcher: ['/calendar', '/calendar/:path*'],
};

export default async function middleware(request) {
  const session = await readSession(request, process.env.SESSION_SECRET);
  if (session) {
    return next({ headers: { 'Cache-Control': 'private, no-store' } });
  }
  const url = new URL(request.url);
  const login = new URL('/login/', url);
  login.searchParams.set('next', url.pathname + url.hash);
  return Response.redirect(login, 302);
}
