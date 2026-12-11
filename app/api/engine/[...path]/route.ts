import { NextRequest, NextResponse } from "next/server";
import { getSession, refreshSession } from "@/lib/auth/server";
import { ENGINE_BASE } from "@/lib/engineConfig";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

/**
 * Authenticated BFF proxy. The browser calls `/api/engine/<engine path>` with
 * the sealed session cookie; we inject the engine Bearer token, forward the
 * request, and transparently refresh once on a 401 (re-sealing rotated tokens).
 * Tokens never leave the server.
 */
async function handle(req: NextRequest, ctx: { params: Promise<{ path: string[] }> }) {
  const session = await getSession();
  if (!session.accessToken) {
    return NextResponse.json({ error: "Unauthenticated" }, { status: 401 });
  }

  const { path } = await ctx.params;
  const target = `${ENGINE_BASE}/${path.join("/")}${req.nextUrl.search}`;

  const method = req.method;
  const bodyText = method === "GET" || method === "HEAD" ? undefined : await req.text();

  const doFetch = (token: string) =>
    fetch(target, {
      method,
      headers: {
        Authorization: `Bearer ${token}`,
        "Content-Type": req.headers.get("content-type") ?? "application/json",
      },
      body: bodyText && bodyText.length ? bodyText : undefined,
      cache: "no-store",
    });

  let res: Response;
  try {
    res = await doFetch(session.accessToken);
    if (res.status === 401) {
      const fresh = await refreshSession(session);
      if (fresh) res = await doFetch(fresh);
    }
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
export const PATCH = handle;
export const PUT = handle;
export const DELETE = handle;
