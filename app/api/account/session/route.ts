import { NextResponse } from "next/server";
import { getSession } from "@/lib/auth/server";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

/** Whether the caller is signed in (for pages outside the `(app)` layout, e.g. invite accept). */
export async function GET() {
  const session = await getSession();
  return NextResponse.json({
    authenticated: !!session.accessToken,
    userId: session.userId ?? null,
  });
}
