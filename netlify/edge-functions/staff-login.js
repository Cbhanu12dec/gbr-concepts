import letters from '../letters-page.js';

// Serves the letter tool at /staff/letters to people who have the staff password.
// Set STAFF_PASSWORD (12 characters or more) in Netlify, under Environment variables, then redeploy.
// Without it the pages stay closed.
const digest = async (s) => new Uint8Array(await crypto.subtle.digest('SHA-256', new TextEncoder().encode(s)));

async function same(a, b) {
  const [x, y] = await Promise.all([digest(a), digest(b)]);
  return x.reduce((diff, v, i) => diff | (v ^ y[i]), 0) === 0;
}

function givenPassword(request) {
  const [scheme, value] = (request.headers.get('authorization') ?? '').split(' ');
  if (scheme.toLowerCase() !== 'basic' || !value) return null;
  try {
    const text = new TextDecoder().decode(Uint8Array.from(atob(value), (c) => c.charCodeAt(0)));
    return text.slice(text.indexOf(':') + 1); // any user name is accepted
  } catch {
    return null;
  }
}

const PRIVATE = { 'Cache-Control': 'private, no-store', 'X-Robots-Tag': 'noindex, nofollow' };

export default async (request) => {
  const expected = Netlify.env.get('STAFF_PASSWORD');
  if (!expected || expected.length < 12)
    return new Response('The staff area is closed until STAFF_PASSWORD (12 characters or more) is set in Netlify.', { status: 503, headers: PRIVATE });
  const given = givenPassword(request);
  if (given === null || !(await same(given, expected)))
    return new Response('Staff password needed.', { status: 401, headers: { ...PRIVATE, 'WWW-Authenticate': 'Basic realm="GBR Concepts staff", charset="UTF-8"' } });
  return new Response(letters, {
    headers: { ...PRIVATE, 'Content-Type': 'text/html; charset=utf-8', 'X-Frame-Options': 'DENY', 'X-Content-Type-Options': 'nosniff', 'Referrer-Policy': 'no-referrer' },
  });
};

export const config = { path: ['/staff', '/staff/letters'] };
