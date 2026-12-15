import { createHmac, randomInt, timingSafeEqual } from 'crypto';
import { adminAuth, adminDb } from '@/lib/firebase-admin';

/**
 * Second sign-in step for receipters.com: after the Firebase password or Google sign-in, a 6-digit
 * code is emailed to the account's address and must be entered before the visitor goes on.
 * Codes are stored hashed in Firestore (login_codes/{uid}); only the server can read that collection.
 */
const COLLECTION = 'login_codes';
const CODE_MS = 10 * 60 * 1000;
const RESEND_MS = 30 * 1000;
const MAX_ATTEMPTS = 5;

/** Addresses on this domain are Receipters staff and go to the owners console after the code step. */
export const STAFF_DOMAIN = 'receipters.com';
export const isStaffEmail = (email: string) => email.trim().toLowerCase().endsWith(`@${STAFF_DOMAIN}`);

function key(): string | null {
  const s = process.env.CONSOLE_SESSION_SECRET;
  return s && s.length >= 16 ? s : null;
}

const hash = (uid: string, code: string, k: string) => createHmac('sha256', k).update(`${uid}:${code}`).digest('base64url');

export const loginCodeConfigured = () => Boolean(key() && adminAuth && adminDb && process.env.FIREBASE_PRIVATE_KEY);

/** Checks the Firebase ID token sent by the browser and returns the signed-in account. */
export async function accountFromIdToken(idToken: unknown): Promise<{ uid: string; email: string } | null> {
  if (typeof idToken !== 'string' || !idToken || !adminAuth) return null;
  try {
    const decoded = await adminAuth.verifyIdToken(idToken);
    return decoded.email ? { uid: decoded.uid, email: decoded.email.toLowerCase() } : null;
  } catch {
    return null;
  }
}

export type IssueResult = { code: string } | { wait: number };

export async function issueCode(uid: string): Promise<IssueResult> {
  const k = key() as string;
  const ref = adminDb!.collection(COLLECTION).doc(uid);
  const existing = (await ref.get()).data() as { issuedAt?: number } | undefined;
  const now = Date.now();
  if (existing?.issuedAt && now - existing.issuedAt < RESEND_MS) {
    return { wait: Math.ceil((RESEND_MS - (now - existing.issuedAt)) / 1000) };
  }
  const code = String(randomInt(0, 1_000_000)).padStart(6, '0');
  await ref.set({ hash: hash(uid, code, k), issuedAt: now, expiresAt: now + CODE_MS, attempts: 0 });
  return { code };
}

export type CheckResult = 'ok' | 'wrong' | 'expired' | 'locked';

export async function checkCode(uid: string, code: string): Promise<CheckResult> {
  const k = key() as string;
  const ref = adminDb!.collection(COLLECTION).doc(uid);
  const record = (await ref.get()).data() as { hash?: string; expiresAt?: number; attempts?: number } | undefined;
  if (!record?.hash || !record.expiresAt || record.expiresAt < Date.now()) return 'expired';
  if ((record.attempts ?? 0) >= MAX_ATTEMPTS) return 'locked';
  const given = Buffer.from(hash(uid, code.trim(), k));
  const stored = Buffer.from(record.hash);
  if (given.length === stored.length && timingSafeEqual(given, stored)) {
    await ref.delete();
    return 'ok';
  }
  await ref.update({ attempts: (record.attempts ?? 0) + 1 });
  return (record.attempts ?? 0) + 1 >= MAX_ATTEMPTS ? 'locked' : 'wrong';
}
