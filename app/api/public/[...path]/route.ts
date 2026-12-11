import { NextRequest, NextResponse } from "next/server";
import { ENGINE_BASE } from "@/lib/engineConfig";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

/**
 * Unauthenticated passthrough for the handful of engine endpoints that must
 * work before a session exists (signup, OTP request, invite preview). Strictly
 * allow-listed so this never becomes an open proxy.
 */
const ALLOW = new Set<string>(["v1/users/signup", "v1/auth/lotp", "v1/invites/preview"]);

async function handle(req: NextRequest, ctx: { params: Promise<{ path: string[] }> }) {
  const { path } = await ctx.params;
  const joined = path.join("/");
  if (!ALLOW.has(joined)) {
    return NextResponse.json({ error: "Not found" }, { status: 404 });
  }

  const target = `${ENGINE_BASE}/${joined}${req.nextUrl.search}`;
  const method = req.method;
  const bodyText = method === "GET" || method === "HEAD" ? undefined : await req.text();

  let res: Response;
  try {
    res = await fetch(target, {
      method,
      headers: { "Content-Type": req.headers.get("content-type") ?? "application/json" },
      body: bodyText && bodyText.length ? bodyText : undefined,
      cache: "no-store",
    });
  } catch {
    return NextResponse.json({ error: "Couldn't reach the server." }, { status: 502 });
  }

  const buf = await res.arrayBuffer();
  const out = new NextResponse(buf, { status: res.status });
  const ct = res.headers.get("content-type");
  if (ct) out.headers.set("content-type", ct);
  return out;
}

export const GET = handle;
export const POST = handle;
