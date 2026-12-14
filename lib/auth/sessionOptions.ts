import type { SessionOptions } from "iron-session";

/**
 * The engine JWT session, sealed in an **httpOnly, encrypted** cookie by
 * iron-session. The browser can never read these tokens (defeats token theft
 * via XSS), and the server reads them to drive the `/api/engine` BFF proxy.
 */
export interface SessionData {
  accessToken?: string;
  refreshToken?: string;
  userId?: string;
}

const DEV_FALLBACK = "rc-dev-only-insecure-session-secret-change-me";

/**
 * Resolve the cookie-sealing password at request time (never at module load, so
 * `next build` doesn't need the secret). iron-session requires >= 32 chars. In
 * production a real SESSION_SECRET is mandatory; in dev we fall back to a fixed
 * value so `npm run dev` works without extra setup.
 */
function sessionPassword(): string {
  const secret = process.env.SESSION_SECRET;
  if (secret && secret.length >= 32) return secret;
  if (process.env.NODE_ENV !== "production") return DEV_FALLBACK;
  throw new Error(
    "SESSION_SECRET (min 32 chars) is required in production to seal the console session cookie."
  );
}

/** Build the iron-session options for this request. */
export function getSessionOptions(): SessionOptions {
  return {
    password: sessionPassword(),
    cookieName: "rc_session",
    cookieOptions: {
      httpOnly: true,
      secure: process.env.NODE_ENV === "production",
      sameSite: "lax",
      path: "/",
      maxAge: 60 * 60 * 24 * 30, // 30 days
    },
  };
}
