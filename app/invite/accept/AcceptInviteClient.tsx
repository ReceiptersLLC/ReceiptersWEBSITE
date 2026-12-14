"use client";

import { useCallback, useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { Building2, Check, AlertCircle, Apple, Play } from "lucide-react";
import { login } from "@/lib/api/auth";
import { acceptInvite, getContexts, previewInvite, type InvitePreview } from "@/lib/api/company";
import { companyContext } from "@/lib/companyContext";

const APP_STORE_URL = "https://apps.apple.com/gb/app/receipters/id6740431170";
const PLAY_STORE_URL = "https://play.google.com/store/apps/details?id=com.receipters.app";

export default function AcceptInviteClient() {
  const router = useRouter();
  const params = useSearchParams();
  const token = params?.get("token") ?? "";

  const [preview, setPreview] = useState<InvitePreview | null>(null);
  const [loadErr, setLoadErr] = useState<string | null>(null);
  const [authed, setAuthed] = useState(false);
  const [busy, setBusy] = useState(false);
  const [actionErr, setActionErr] = useState<string | null>(null);
  const [joined, setJoined] = useState(false);

  // Point the console at the company the invite was for (best-effort).
  const syncContext = useCallback(async (companyName?: string) => {
    try {
      const contexts = await getContexts();
      const match = [...contexts]
        .reverse()
        .find((c) => c.type === "COMPANY" && c.name === companyName);
      companyContext.set(match?.companyId ?? null);
    } catch {
      /* non-fatal */
    }
  }, []);

  useEffect(() => {
    // This page lives outside the (app) layout, so read the session directly.
    fetch("/api/account/session")
      .then((r) => r.json())
      .then((d) => setAuthed(!!d.authenticated))
      .catch(() => setAuthed(false));
    if (!token) {
      setLoadErr("This invite link is missing its token.");
      return;
    }
    previewInvite(token)
      .then(setPreview)
      .catch(() => setLoadErr("We couldn't find this invitation. It may have been withdrawn."));
  }, [token]);

  // If the invite was already accepted (e.g. we arrived here right after signup),
  // treat it as success and line the console context up.
  useEffect(() => {
    if (preview?.accepted && authed) {
      setJoined(true);
      void syncContext(preview.companyName);
    }
  }, [preview?.accepted, preview?.companyName, authed, syncContext]);

  async function accept() {
    setBusy(true);
    setActionErr(null);
    try {
      await acceptInvite(token);
      await syncContext(preview?.companyName);
      setJoined(true);
    } catch (err: unknown) {
      setActionErr(
        (err as { response?: { data?: { message?: string } } })?.response?.data?.message ??
          "Couldn't accept the invite."
      );
    } finally {
      setBusy(false);
    }
  }

  return (
    <div className="flex min-h-screen items-center justify-center bg-slate-50 px-4 py-10">
      <div className="w-full max-w-md rounded-2xl border border-slate-200 bg-white p-8 shadow-sm">
        <div className="flex items-center justify-center gap-2">
          <Image src="/img/logo.svg" alt="Receipters" width={26} height={39} priority />
          <span className="text-base font-semibold tracking-tight text-slate-900">Receipters</span>
        </div>

        {loadErr ? (
          <div className="mt-6 flex items-start gap-2 text-sm text-rose-600">
            <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" /> {loadErr}
          </div>
        ) : !preview ? (
          <p className="mt-6 text-center text-sm text-slate-500">Loading invitation…</p>
        ) : joined ? (
          <JoinedState companyName={preview.companyName} onOpenConsole={() => router.push("/company/overview")} />
        ) : preview.expired ? (
          <State title="Invitation expired" body="Ask your admin to send a fresh invite." />
        ) : (
          <>
            <div className="mt-6 flex items-center gap-3 rounded-xl bg-slate-50 p-4">
              <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-indigo-50 text-[#2E388F]">
                <Building2 className="h-5 w-5" />
              </span>
              <div>
                <p className="font-semibold text-slate-900">{preview.companyName}</p>
                <p className="text-sm text-slate-500">
                  invited you as <strong>{preview.role.charAt(0) + preview.role.slice(1).toLowerCase()}</strong>
                  {preview.departmentName ? ` · ${preview.departmentName}` : ""}
                </p>
              </div>
            </div>

            {authed ? (
              <>
                <button onClick={accept} disabled={busy} className="btn-primary mt-6 w-full">
                  {busy ? "Joining…" : <span className="inline-flex items-center justify-center gap-2"><Check className="h-4 w-4" /> Accept &amp; join</span>}
                </button>
                {actionErr ? <p className="mt-3 text-sm text-rose-600">{actionErr}</p> : null}
              </>
            ) : (
              <>
                <p className="mt-6 text-sm text-slate-600">To join, create your account or sign in.</p>
                <Link href={`/join?inviteToken=${encodeURIComponent(token)}`} className="btn-primary mt-4 block w-full text-center">
                  Create account &amp; join
                </Link>
                <SignInInline onSignedIn={() => setAuthed(true)} />
              </>
            )}
          </>
        )}
      </div>

      <style jsx global>{`
        .btn-primary {
          border-radius: 0.5rem;
          background: #2e388f;
          padding: 0.625rem 1rem;
          font-size: 0.875rem;
          font-weight: 600;
          color: #fff;
        }
        .btn-primary:hover {
          background: #232a6e;
        }
        .btn-primary:disabled {
          opacity: 0.6;
        }
      `}</style>
    </div>
  );
}

/** Post-accept success: lead with the mobile apps, console is secondary. */
function JoinedState({ companyName, onOpenConsole }: { companyName: string; onOpenConsole: () => void }) {
  return (
    <div className="mt-6 text-center">
      <span className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-indigo-50 text-[#2E388F]">
        <Check className="h-6 w-6" />
      </span>
      <h1 className="mt-4 text-lg font-semibold text-slate-900">You&apos;re in!</h1>
      <p className="mt-1 text-sm text-slate-500">
        You&apos;ve joined <strong className="text-slate-700">{companyName}</strong>. Receipters lives on your
        phone — get the app to start capturing receipts.
      </p>

      <div className="mt-6 space-y-2">
        <a
          href={APP_STORE_URL}
          target="_blank"
          rel="noopener noreferrer"
          className="flex w-full items-center justify-center gap-2 rounded-lg bg-slate-900 py-2.5 text-sm font-semibold text-white hover:bg-slate-800"
        >
          <Apple className="h-4 w-4" /> Download on the App Store
        </a>
        <a
          href={PLAY_STORE_URL}
          target="_blank"
          rel="noopener noreferrer"
          className="flex w-full items-center justify-center gap-2 rounded-lg border border-slate-300 py-2.5 text-sm font-semibold text-slate-800 hover:bg-slate-50"
        >
          <Play className="h-4 w-4" /> Get it on Google Play
        </a>
      </div>

      <button
        onClick={onOpenConsole}
        className="mt-5 text-sm font-medium text-[#2E388F] hover:underline"
      >
        Or open the web console
      </button>
    </div>
  );
}

function State({ title, body }: { title: string; body: string }) {
  return (
    <div className="mt-6">
      <h1 className="text-lg font-semibold text-slate-900">{title}</h1>
      <p className="mt-1 text-sm text-slate-500">{body}</p>
    </div>
  );
}

function SignInInline({ onSignedIn }: { onSignedIn: () => void }) {
  const [open, setOpen] = useState(false);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [busy, setBusy] = useState(false);
  const [err, setErr] = useState<string | null>(null);

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    setBusy(true);
    setErr(null);
    try {
      await login(email.trim(), password);
      onSignedIn();
    } catch {
      setErr("Couldn't sign in.");
      setBusy(false);
    }
  }

  if (!open) {
    return (
      <button onClick={() => setOpen(true)} className="mt-3 w-full text-center text-sm font-medium text-slate-600 hover:text-slate-900">
        I already have an account
      </button>
    );
  }
  return (
    <form onSubmit={submit} className="mt-4 space-y-2">
      <input
        type="email"
        required
        placeholder="Email"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
        className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm"
      />
      <input
        type="password"
        required
        placeholder="Password"
        value={password}
        onChange={(e) => setPassword(e.target.value)}
        className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm"
      />
      {err ? <p className="text-sm text-rose-600">{err}</p> : null}
      <button type="submit" disabled={busy} className="btn-primary w-full">
        {busy ? "Signing in…" : "Sign in & continue"}
      </button>
    </form>
  );
}
