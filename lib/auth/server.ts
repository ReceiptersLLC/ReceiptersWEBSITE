import { getIronSession } from "iron-session";
import { cookies } from "next/headers";
import { getSessionOptions, type SessionData } from "./sessionOptions";
import { ENGINE_BASE, type AuthResponse } from "@/lib/engineConfig";

/**
 * Read (and, in route handlers / server actions, write) the sealed engine
 * session. Server-only — importing `next/headers` keeps it off the client.
 */
export async function getSession() {
  return getIronSession<SessionData>(await cookies(), getSessionOptions());
}

/** Store engine tokens in the sealed cookie. */
export async function writeSession(session: SessionData, auth: AuthResponse) {
  session.accessToken = auth.accessToken;
  session.refreshToken = auth.refreshToken ?? undefined;
  session.userId = auth.id;
}

/**
 * Exchange the stored refresh token for a fresh access token and re-seal the
 * cookie. Returns the new access token, or null (and destroys the session) if
 * refresh failed. Shared by the BFF proxy's 401 retry.
 */
export async function refreshSession(
  session: Awaited<ReturnType<typeof getSession>>
): Promise<string | null> {
  if (!session.refreshToken) return null;
  try {
    const res = await fetch(`${ENGINE_BASE}/v1/auth/refresh`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ refreshToken: session.refreshToken }),
      cache: "no-store",
    });
    if (!res.ok) {
      session.destroy();
      return null;
    }
    const auth = (await res.json()) as AuthResponse;
    session.accessToken = auth.accessToken;
    if (auth.refreshToken) session.refreshToken = auth.refreshToken;
    if (auth.id) session.userId = auth.id;
    await session.save();
    return auth.accessToken;
  } catch {
    session.destroy();
    return null;
  }
}
