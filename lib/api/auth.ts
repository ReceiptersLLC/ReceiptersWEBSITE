"use client";

import { engineApi } from "@/lib/engineApi";
import { publicApi } from "@/lib/publicApi";

export interface SignupPayload {
  firstName: string;
  middleName?: string;
  lastName: string;
  email: string;
  phoneNumber: string;
  password: string;
  country?: string;
}

export interface Me {
  uuid: string;
  firstName: string;
  lastName: string;
  email: string;
  phoneNumber?: string | null;
  country?: string | null;
}

/**
 * Email + password login. Hits the server login route, which validates against
 * the engine and seals the session in an httpOnly cookie — no token touches JS.
 */
export async function login(email: string, password: string): Promise<void> {
  const res = await fetch("/api/account/login", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ email, password }),
  });
  if (!res.ok) throw new Error("login_failed");
}

/** Clear the sealed session. */
export async function logout(): Promise<void> {
  await fetch("/api/account/logout", { method: "POST" });
}

/** Public — creates the engine account (no session yet). */
export async function signup(payload: SignupPayload): Promise<void> {
  await publicApi.post("/v1/users/signup", payload);
}

export async function fetchMe(): Promise<Me> {
  const { data } = await engineApi.get<Me>("/v1/users/me");
  return data;
}
