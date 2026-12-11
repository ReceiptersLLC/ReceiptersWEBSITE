"use client";

import { createContext, useContext } from "react";

/**
 * Client-visible session facts, seeded by the server `(app)` layout from the
 * sealed cookie. Holds no tokens — only whether we're signed in and who we are
 * (used to hide self-targeted actions). Because it's server-rendered, there's
 * no auth flash / hydration mismatch.
 */
export interface ClientSession {
  authenticated: boolean;
  userId: string | null;
}

const SessionCtx = createContext<ClientSession>({ authenticated: false, userId: null });

export function SessionProvider({
  value,
  children,
}: {
  value: ClientSession;
  children: React.ReactNode;
}) {
  return <SessionCtx.Provider value={value}>{children}</SessionCtx.Provider>;
}

export function useSession(): ClientSession {
  return useContext(SessionCtx);
}
