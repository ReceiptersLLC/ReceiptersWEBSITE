/**
 * FursaPay's own back end on AWS (api.fursapay.com). The key is FursaPay's PUBLIC key, the same one
 * www.fursapay.com puts in its pages: it only lets a browser ask; FursaPay's server decides what each
 * signed-in account may see. Staff numbers come from its staff_overview function, which refuses anyone
 * who is not FursaPay staff (owner/admin or reviewer).
 */
export const FURSAPAY_API = 'https://api.fursapay.com';
const FURSAPAY_PUBLIC_KEY =
  'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJyb2xlIjoiYW5vbiIsImlzcyI6InN1cGFiYXNlIiwiaWF0IjoxNzk1NDc4NDAwLCJleHAiOjIxMTA4Mzg0MDB9.5_3Njg4h4BSOkKgCDotp_T2pExAIATHUe4NLCjRVngA';

/** The FursaPay owner/admin account Receipters signs in with. */
export const FURSAPAY_OWNER_EMAIL = 'receipters@receipters.com';

export type FursaSession = { token: string; email: string; expiresAt: number };

export type FursaOverview = {
  mode?: string;
  customers?: number;
  new_7d?: number;
  ids_waiting?: number;
  ids_verified?: number;
  mchango_review?: number;
  messages_open?: number;
  payouts_waiting?: number;
  payouts_waiting_amount?: number;
  payouts_oldest?: string | null;
  topups_waiting?: number;
  customer_money?: number;
  settlement?: number;
  books_balance?: number;
  tx_24h?: number;
  tx_24h_amount?: number;
};

const headers = (token?: string) => ({
  apikey: FURSAPAY_PUBLIC_KEY,
  'Content-Type': 'application/json',
  ...(token ? { Authorization: `Bearer ${token}` } : {}),
});

async function call(path: string, body: unknown, token?: string) {
  let res: Response;
  try {
    res = await fetch(`${FURSAPAY_API}${path}`, { method: 'POST', headers: headers(token), body: JSON.stringify(body) });
  } catch {
    throw new Error('Could not reach FursaPay. Check your internet and try again.');
  }
  const data = await res.json().catch(() => ({}));
  if (!res.ok) {
    const msg = String(data.msg || data.message || data.error_description || data.error || '');
    throw Object.assign(new Error(msg || 'FursaPay could not do that. Try again shortly.'), { status: res.status, raw: msg });
  }
  return data;
}

/** Emails a FursaPay sign-in code. Never creates an account. */
export async function sendFursaCode(email: string) {
  try {
    await call('/auth/v1/otp', { email, create_user: false });
  } catch (e) {
    const raw = (e as { raw?: string }).raw || '';
    if (/not allowed|signups|not found/i.test(raw)) throw new Error('No FursaPay account uses this email.');
    if (/rate|seconds|too many/i.test(raw)) throw new Error('Please wait a minute before asking for another code.');
    throw e;
  }
}

export async function verifyFursaCode(email: string, code: string): Promise<FursaSession> {
  try {
    const d = await call('/auth/v1/verify', { type: 'email', email, token: code });
    return { token: d.access_token, email: d.user?.email || email, expiresAt: Date.now() + (Number(d.expires_in) || 3600) * 1000 };
  } catch (e) {
    const raw = (e as { raw?: string }).raw || '';
    if (/expired|invalid/i.test(raw)) throw new Error('That code is wrong or has expired.');
    throw e;
  }
}

export async function fursaOverview(token: string): Promise<FursaOverview> {
  try {
    return (await call('/rest/v1/rpc/staff_overview', {}, token)) as FursaOverview;
  } catch (e) {
    const status = (e as { status?: number }).status;
    const raw = (e as { raw?: string }).raw || '';
    if (status === 401 || /jwt|expired/i.test(raw)) throw Object.assign(new Error('Your FursaPay sign-in has expired. Sign in again.'), { expired: true });
    if (/staff|not allowed|permission/i.test(raw)) throw new Error('This account is not FursaPay staff, so it cannot see these numbers.');
    throw e;
  }
}

/** Kept for this browser tab only; never in a cookie or local storage. */
const KEY = 'rc_fursapay_session';
export function loadFursaSession(): FursaSession | null {
  try {
    const s = JSON.parse(sessionStorage.getItem(KEY) || 'null') as FursaSession | null;
    return s && s.expiresAt > Date.now() + 30_000 ? s : null;
  } catch {
    return null;
  }
}
export function saveFursaSession(s: FursaSession | null) {
  try {
    if (s) sessionStorage.setItem(KEY, JSON.stringify(s));
    else sessionStorage.removeItem(KEY);
  } catch {
    /* private mode: the session simply is not kept */
  }
}
