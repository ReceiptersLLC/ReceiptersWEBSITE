"use client";

import { Suspense, useState } from "react";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { login, signup } from "@/lib/api/auth";
import { acceptInvite } from "@/lib/api/company";

/**
 * Engine-backed sign-up for the company console. Creates a Receipters (engine)
 * account, signs in to seal the session, then either accepts a pending invite
 * or sends the new owner into onboarding. Kept separate from the marketing
 * Firebase sign-up at /signup, which authenticates a different system.
 */
function JoinForm() {
  const router = useRouter();
  const params = useSearchParams();
  const inviteToken = params?.get("inviteToken") ?? "";

  const [firstName, setFirstName] = useState("");
  const [lastName, setLastName] = useState("");
  const [email, setEmail] = useState("");
  const [phoneNumber, setPhoneNumber] = useState("");
  const [password, setPassword] = useState("");
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    setBusy(true);
    setError(null);
    try {
      await signup({ firstName, lastName, email: email.trim(), phoneNumber, password });
      await login(email.trim(), password);
      if (inviteToken) {
        try {
          await acceptInvite(inviteToken);
        } catch {
          /* let the accept page surface any issue and offer a retry */
        }
        router.push(`/invite/accept?token=${encodeURIComponent(inviteToken)}`);
      } else {
        router.push("/onboarding");
      }
    } catch (err: unknown) {
      setError(
        (err as { response?: { data?: { message?: string } } })?.response?.data?.message ??
          "Couldn't create your account. Check your details and try again."
      );
      setBusy(false);
    }
  }

  return (
    <div className="flex min-h-screen items-center justify-center bg-slate-50 px-4 py-10">
      <form onSubmit={submit} className="w-full max-w-sm rounded-2xl border border-slate-200 bg-white p-8 shadow-sm">
        <h1 className="text-xl font-semibold text-slate-900">Create your Receipters account</h1>
        <p className="mt-1 text-sm text-slate-500">
          {inviteToken ? "Set up your account to join your team." : "Set up your account to manage your company."}
        </p>

        <div className="mt-6 grid grid-cols-2 gap-3">
          <input aria-label="First name" required placeholder="First name" value={firstName} onChange={(e) => setFirstName(e.target.value)} className="rounded-lg border border-slate-300 px-3 py-2 text-sm outline-none focus:border-slate-400" />
          <input aria-label="Last name" required placeholder="Last name" value={lastName} onChange={(e) => setLastName(e.target.value)} className="rounded-lg border border-slate-300 px-3 py-2 text-sm outline-none focus:border-slate-400" />
        </div>
        <input type="email" required placeholder="Email" value={email} onChange={(e) => setEmail(e.target.value)} className="mt-3 w-full rounded-lg border border-slate-300 px-3 py-2 text-sm outline-none focus:border-slate-400" />
        <input type="tel" required placeholder="Phone number" value={phoneNumber} onChange={(e) => setPhoneNumber(e.target.value)} className="mt-3 w-full rounded-lg border border-slate-300 px-3 py-2 text-sm outline-none focus:border-slate-400" />
        <input type="password" required placeholder="Password" value={password} onChange={(e) => setPassword(e.target.value)} className="mt-3 w-full rounded-lg border border-slate-300 px-3 py-2 text-sm outline-none focus:border-slate-400" />

        {error ? <p className="mt-3 text-sm text-rose-600">{error}</p> : null}

        <button type="submit" disabled={busy} className="mt-6 w-full rounded-lg bg-[#2E388F] py-2.5 text-sm font-semibold text-white hover:bg-[#232a6e] disabled:opacity-60">
          {busy ? "Creating account…" : "Create account"}
        </button>

        <p className="mt-4 text-center text-sm text-slate-500">
          Already have an account?{" "}
          <Link href={inviteToken ? `/invite/accept?token=${encodeURIComponent(inviteToken)}` : "/onboarding"} className="font-medium text-[#2E388F] hover:underline">
            Sign in
          </Link>
        </p>
      </form>
    </div>
  );
}

export default function JoinPage() {
  return (
    <Suspense fallback={null}>
      <JoinForm />
    </Suspense>
  );
}
