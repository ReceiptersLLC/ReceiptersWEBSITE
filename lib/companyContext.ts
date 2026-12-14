"use client";

import { useSyncExternalStore } from "react";
import type { AccountContext } from "@/lib/api/company";

/**
 * The active account the console is acting in: the personal wallet (null) or a
 * company. Persisted per-browser so the choice survives reloads. Mirrors the
 * RN AccountSwitcher's behaviour.
 */
const KEY = "rc.activeCompanyId";

let activeCompanyId: string | null = null;
let hydrated = false;
const listeners = new Set<() => void>();

function hydrate() {
  if (hydrated || typeof window === "undefined") return;
  hydrated = true;
  try {
    activeCompanyId = window.localStorage.getItem(KEY);
  } catch {
    activeCompanyId = null;
  }
}

function notify() {
  listeners.forEach((l) => l());
}

export const companyContext = {
  get(): string | null {
    hydrate();
    return activeCompanyId;
  },
  set(companyId: string | null) {
    hydrate();
    activeCompanyId = companyId;
    try {
      if (companyId) window.localStorage.setItem(KEY, companyId);
      else window.localStorage.removeItem(KEY);
    } catch {
      /* ignore */
    }
    notify();
  },
  subscribe(listener: () => void): () => void {
    listeners.add(listener);
    return () => listeners.delete(listener);
  },
};

export function useActiveCompanyId(): string | null {
  return useSyncExternalStore(
    companyContext.subscribe,
    () => companyContext.get(),
    () => null
  );
}

export function resolveActiveContext(
  contexts: AccountContext[] | undefined,
  activeCompanyId: string | null
): AccountContext | null {
  if (!contexts) return null;
  if (!activeCompanyId) return contexts.find((c) => c.type === "PERSONAL") ?? null;
  return contexts.find((c) => c.type === "COMPANY" && c.companyId === activeCompanyId) ?? null;
}

export function roleAtLeast(role: string | null | undefined, min: "ADMIN" | "APPROVER" | "EMPLOYEE"): boolean {
  const rank: Record<string, number> = { OWNER: 4, ADMIN: 3, APPROVER: 2, EMPLOYEE: 1 };
  if (!role) return false;
  return (rank[role] ?? 0) >= (rank[min] ?? 0);
}
