"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { Building2, Users, LayoutGrid, LogOut, ChevronDown, User as UserIcon } from "lucide-react";
import { login, logout } from "@/lib/api/auth";
import { useContexts } from "@/lib/queries/company";
import { companyContext, useActiveCompanyId, resolveActiveContext } from "@/lib/companyContext";

function SignInPanel({ onDone }: { onDone: () => void }) {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    setBusy(true);
    setError(null);
    try {
      await login(email.trim(), password);
      onDone();
    } catch {
      setError("Couldn't sign in. Check your email and password.");
      setBusy(false);
    }
  }

  return (
    <div className="flex min-h-screen items-center justify-center bg-slate-50 px-4">
      <form onSubmit={submit} className="w-full max-w-sm rounded-2xl border border-slate-200 bg-white p-8 shadow-sm">
        <h1 className="text-xl font-semibold text-slate-900">Sign in to Receipters</h1>
        <p className="mt-1 text-sm text-slate-500">Access your company console.</p>
        <label className="mt-6 block text-sm font-medium text-slate-700">Email</label>
        <input
          type="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          required
          className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2 text-sm outline-none focus:border-slate-400"
        />
        <label className="mt-4 block text-sm font-medium text-slate-700">Password</label>
        <input
          type="password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          required
          className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2 text-sm outline-none focus:border-slate-400"
        />
        {error ? <p className="mt-3 text-sm text-rose-600">{error}</p> : null}
        <button
          type="submit"
          disabled={busy}
          className="mt-6 w-full rounded-lg bg-[#2E388F] py-2.5 text-sm font-semibold text-white hover:bg-[#232a6e] disabled:opacity-60"
        >
          {busy ? "Signing in…" : "Sign in"}
        </button>
        <p className="mt-4 text-center text-sm text-slate-500">
          New here?{" "}
          <Link href="/join" className="font-medium text-[#2E388F] hover:underline">
            Create an account
          </Link>
        </p>
      </form>
    </div>
  );
}

function ContextSwitcher() {
  const router = useRouter();
  const pathname = usePathname();
  const { data: contexts } = useContexts();
  const activeCompanyId = useActiveCompanyId();
  const active = resolveActiveContext(contexts, activeCompanyId);
  const [open, setOpen] = useState(false);

  const companies = (contexts ?? []).filter((c) => c.type === "COMPANY");
  const isCompany = active?.type === "COMPANY";

  // Pick a context, then enter the console. Choosing from outside the console
  // (e.g. on /onboarding) routes you in; switching while already inside stays on
  // the current tab, which re-queries for the newly-active context.
  function selectContext(companyId: string | null) {
    companyContext.set(companyId);
    setOpen(false);
    if (!pathname.startsWith("/company")) router.push("/company/overview");
  }

  return (
    <div className="relative">
      <button
        onClick={() => setOpen((o) => !o)}
        className="flex items-center gap-2 rounded-xl border border-slate-200 bg-white px-3 py-1.5 text-sm font-medium text-slate-800 hover:bg-slate-50"
      >
        <span
          className={`flex h-6 w-6 items-center justify-center rounded-lg text-white ${isCompany ? "bg-[#2E388F]" : "bg-slate-700"}`}
        >
          {isCompany ? <Building2 className="h-3.5 w-3.5" /> : <UserIcon className="h-3.5 w-3.5" />}
        </span>
        <span className="max-w-[160px] truncate">{active?.name ?? "Personal"}</span>
        <ChevronDown className="h-4 w-4 text-slate-400" />
      </button>
      {open ? (
        <div className="absolute z-20 mt-2 w-64 rounded-xl border border-slate-200 bg-white p-1.5 shadow-lg">
          <p className="px-2 py-1 text-xs font-semibold uppercase tracking-wide text-slate-400">Personal</p>
          <button
            onClick={() => selectContext(null)}
            className={`flex w-full items-center gap-2 rounded-lg px-2 py-2 text-sm hover:bg-slate-50 ${!isCompany ? "text-[#2E388F]" : "text-slate-700"}`}
          >
            <UserIcon className="h-4 w-4" />
            {contexts?.find((c) => c.type === "PERSONAL")?.name ?? "My wallet"}
          </button>
          {companies.length > 0 ? (
            <>
              <p className="mt-1 px-2 py-1 text-xs font-semibold uppercase tracking-wide text-slate-400">Companies</p>
              {companies.map((c) => (
                <button
                  key={c.companyId}
                  onClick={() => selectContext(c.companyId)}
                  className={`flex w-full items-center justify-between rounded-lg px-2 py-2 text-sm hover:bg-slate-50 ${
                    activeCompanyId === c.companyId ? "text-[#2E388F]" : "text-slate-700"
                  }`}
                >
                  <span className="flex items-center gap-2">
                    <Building2 className="h-4 w-4" />
                    <span className="truncate">{c.name}</span>
                  </span>
                  <span className="rounded bg-slate-100 px-1.5 py-0.5 text-[10px] font-medium text-slate-500">{c.role}</span>
                </button>
              ))}
            </>
          ) : null}
          <Link
            href="/onboarding"
            onClick={() => setOpen(false)}
            className="mt-1 block rounded-lg px-2 py-2 text-sm font-medium text-[#2E388F] hover:bg-indigo-50"
          >
            + New company
          </Link>
        </div>
      ) : null}
    </div>
  );
}

const NAV = [
  { href: "/company/overview", label: "Overview", icon: LayoutGrid },
  { href: "/company/team", label: "Team", icon: Users },
  { href: "/company/departments", label: "Departments", icon: Building2 },
];

export default function ConsoleShell({
  children,
  initialAuthed,
}: {
  children: React.ReactNode;
  initialAuthed: boolean;
}) {
  const router = useRouter();
  const pathname = usePathname();
  // Seeded from the server-read session cookie — no auth flash, no hydration mismatch.
  const [authed, setAuthed] = useState<boolean>(initialAuthed);
  const activeCompanyId = useActiveCompanyId();

  if (!authed)
    return (
      <SignInPanel
        onDone={() => {
          setAuthed(true);
          router.refresh();
        }}
      />
    );

  const isCompanyArea = pathname.startsWith("/company");

  return (
    <div className="min-h-screen bg-slate-50">
      <header className="sticky top-0 z-10 border-b border-slate-200 bg-white/90 backdrop-blur">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3">
          <div className="flex items-center gap-4">
            <Link href="/onboarding" className="flex items-center gap-2">
              <Image src="/img/logo.svg" alt="Receipters" width={22} height={33} priority />
              <span className="text-base font-semibold text-slate-900">Receipters</span>
            </Link>
            <span className="hidden text-slate-300 sm:inline">/</span>
            <ContextSwitcher />
          </div>
          <button
            onClick={async () => {
              await logout();
              setAuthed(false);
              router.push("/");
              router.refresh();
            }}
            className="flex items-center gap-1.5 rounded-lg px-2.5 py-1.5 text-sm text-slate-500 hover:bg-slate-100 hover:text-slate-800"
          >
            <LogOut className="h-4 w-4" /> Sign out
          </button>
        </div>
        {isCompanyArea && activeCompanyId ? (
          <nav className="mx-auto flex max-w-6xl gap-1 px-4">
            {NAV.map((item) => {
              const active = pathname === item.href || pathname.startsWith(`${item.href}/`);
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={`flex items-center gap-2 border-b-2 px-3 py-2.5 text-sm font-medium transition-colors ${
                    active ? "border-[#2E388F] text-[#2E388F]" : "border-transparent text-slate-500 hover:text-slate-800"
                  }`}
                >
                  <item.icon className="h-4 w-4" />
                  {item.label}
                </Link>
              );
            })}
          </nav>
        ) : null}
      </header>
      <main className="mx-auto max-w-6xl px-4 py-8">{children}</main>
    </div>
  );
}
