// Ends the session and goes back to the home page.
import { sessionCookie } from '../../lib/session.js';

export function GET(request) {
  return new Response(null, {
    status: 302,
    headers: {
      Location: new URL('/', request.url).toString(),
      'Set-Cookie': sessionCookie('', 0),
      'Cache-Control': 'no-store',
    },
  });
}
