import { NextResponse } from "next/server";
import { getSession, writeSession } from "@/lib/auth/server";
import { ENGINE_BASE, type AuthResponse } from "@/lib/engineConfig";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

/** Email + password → engine `/v1/auth`; seal the tokens, return only the uid. */
export async function POST(req: Request) {
  let email: string, password: string;
  try {
    ({ email, password } = await req.json());
  } catch {
    return NextResponse.json({ error: "Invalid request body." }, { status: 400 });
  }
  if (!email || !password) {
    return NextResponse.json({ error: "Email and password are required." }, { status: 400 });
  }

  let res: Response;
  try {
    res = await fetch(`${ENGINE_BASE}/v1/auth`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ email, password }),
      cache: "no-store",
    });
  } catch {
    return NextResponse.json({ error: "Couldn't reach the server." }, { status: 502 });
  }

  if (!res.ok) {
    const status = res.status === 401 || res.status === 400 || res.status === 403 ? 401 : 502;
    return NextResponse.json({ error: "Invalid email or password." }, { status });
  }

  const auth = (await res.json()) as AuthResponse;
  const session = await getSession();
  await writeSession(session, auth);
  await session.save();
  return NextResponse.json({ userId: auth.id });
}
