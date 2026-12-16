import { createHmac, timingSafeEqual } from 'crypto';

/** Emails allowed into the owners console. Fixed in code; CONSOLE_OWNER_EMAILS can extend it later. */
export const CONSOLE_OWNER_EMAIL = 'receipters@receipters.com';

export const SESSION_COOKIE = 'rc_console';
/** Readable twin of the session cookie with no secret in it: the website menu uses it to show a Console link. */
export const SESSION_HINT_COOKIE = 'rc_console_hint';
const SESSION_SECONDS = 8 * 60 * 60;
const LINK_SECONDS = 15 * 60;
/** A ticket the console's server hands the eTIMS hub; the hub checks it back with /api/console/hub-ticket. */
const HUB_SECONDS = 2 * 60;

export function ownerEmails(): string[] {
  const extra = (process.env.CONSOLE_OWNER_EMAILS || '')
    .split(',')
    .map((e) => e.trim().toLowerCase())
    .filter(Boolean);
  return [CONSOLE_OWNER_EMAIL, ...extra];
}

/** Every @receipters.com address is staff and may use the console, along with the listed owners. */
export const isOwnerEmail = (email: string) => {
  const address = email.trim().toLowerCase();
  return address.endsWith('@receipters.com') || ownerEmails().includes(address);
};

function secret(): string | null {
  return process.env.CONSOLE_SESSION_SECRET && process.env.CONSOLE_SESSION_SECRET.length >= 16
    ? process.env.CONSOLE_SESSION_SECRET
    : null;
}

const b64 = (value: string) => Buffer.from(value).toString('base64url');
const unb64 = (value: string) => Buffer.from(value, 'base64url').toString();

function sign(kind: string, payload: string, key: string) {
  return createHmac('sha256', key).update(`${kind}.${payload}`).digest('base64url');
}

function safeEqual(a: string, b: string) {
  const x = Buffer.from(a);
  const y = Buffer.from(b);
  return x.length === y.length && timingSafeEqual(x, y);
}

/** Signed, expiring token for an emailed sign-in link ("link"), a browser session ("session") or the eTIMS hub ("hub"). */
export function createToken(kind: 'link' | 'session' | 'hub', email: string): string | null {
  const key = secret();
  if (!key) return null;
  const ttl = kind === 'link' ? LINK_SECONDS : kind === 'hub' ? HUB_SECONDS : SESSION_SECONDS;
  const now = Math.floor(Date.now() / 1000);
  const payload = b64(JSON.stringify({ e: email.toLowerCase(), x: now + ttl, i: now }));
  return `${payload}.${sign(kind, payload, key)}`;
}

export function readTokenFull(
  kind: 'link' | 'session' | 'hub',
  token: string | undefined
): { email: string; issuedAt: number } | null {
  const key = secret();
  if (!key || !token) return null;
  const [payload, signature] = token.split('.');
  if (!payload || !signature || !safeEqual(signature, sign(kind, payload, key))) return null;
  try {
    const { e, x, i } = JSON.parse(unb64(payload)) as { e: string; x: number; i?: number };
    if (!e || x < Math.floor(Date.now() / 1000) || !isOwnerEmail(e)) return null;
    return { email: e, issuedAt: i ?? 0 };
  } catch {
    return null;
  }
}

export function readToken(kind: 'link' | 'session' | 'hub', token: string | undefined): string | null {
  return readTokenFull(kind, token)?.email ?? null;
}

/** Attaches the signed-in session cookie to a response. */
export function setSessionCookie(response: { cookies: { set: (name: string, value: string, options: Record<string, unknown>) => void } }, email: string) {
  response.cookies.set(SESSION_COOKIE, createToken('session', email) as string, {
    httpOnly: true,
    secure: process.env.NODE_ENV === 'production',
    sameSite: 'lax',
    path: '/',
    maxAge: SESSION_SECONDS,
  });
  response.cookies.set(SESSION_HINT_COOKIE, '1', {
    httpOnly: false,
    secure: process.env.NODE_ENV === 'production',
    sameSite: 'lax',
    path: '/',
    maxAge: SESSION_SECONDS,
  });
}

export const sessionMaxAge = SESSION_SECONDS;

export const secretConfigured = () => secret() !== null;

/** Sends an email through the Resend HTTP API. Returns false when email is not configured. */
export async function sendEmail(opts: { to: string; subject: string; html: string; text: string; replyTo?: string; fromName?: string }): Promise<boolean> {
  const apiKey = process.env.RESEND_API_KEY;
  if (!apiKey) return false;
  // CONSOLE_FROM_EMAIL may hold a bare address or "Name <address>". Build a valid sender either way,
  // because characters like < and > can be mangled on their way through the hosting build.
  const configured = process.env.CONSOLE_FROM_EMAIL || '';
  const address = configured.match(/[^\s<>"']+@[^\s<>"']+\.[^\s<>"']+/)?.[0] || 'receipters@receipters.com';
  const fromName = (opts.fromName || 'Receipters').replace(/[^\w .-]/g, '');
  const from = `${fromName} <${address}>`;
  const res = await fetch('https://api.resend.com/emails', {
    method: 'POST',
    headers: { Authorization: `Bearer ${apiKey}`, 'Content-Type': 'application/json' },
    body: JSON.stringify({ from, to: [opts.to], subject: opts.subject, html: opts.html, text: opts.text, ...(opts.replyTo ? { reply_to: opts.replyTo } : {}) }),
  });
  if (!res.ok) console.error('Resend error:', res.status, await res.text().catch(() => ''));
  return res.ok;
}

export const escapeHtml = (v: string) =>
  String(v).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

/**
 * Public address used in emailed links and redirects. It is fixed on purpose: request headers can be forged,
 * and a forged host would put a valid sign-in token in a link to someone else's site.
 */
export function publicBaseUrl(requestOrigin: string): string {
  const configured = process.env.CONSOLE_BASE_URL;
  if (configured) return configured.replace(/\/$/, '');
  return process.env.NODE_ENV === 'production' ? 'https://www.receipters.com' : requestOrigin;
}
