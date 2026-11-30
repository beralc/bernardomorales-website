// Public config for the login page (the OAuth client ID is not a secret).
export function GET() {
  const clientId = process.env.GOOGLE_CLIENT_ID || '';
  return new Response(JSON.stringify({ clientId }), {
    headers: { 'Content-Type': 'application/json', 'Cache-Control': 'no-store' },
  });
}
