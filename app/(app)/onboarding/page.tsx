"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Building2, User as UserIcon, Check } from "lucide-react";
import { useCreateCompany, useContexts } from "@/lib/queries/company";
import { companyContext } from "@/lib/companyContext";

type Choice = "individual" | "company" | null;

export default function OnboardingPage() {
  const router = useRouter();
  const { data: contexts } = useContexts();
  const createCompany = useCreateCompany();
  const [choice, setChoice] = useState<Choice>(null);

  const [form, setForm] = useState({ name: "", kraPin: "", country: "KE", defaultCurrency: "KES" });
  const [error, setError] = useState<string | null>(null);

  const hasCompanies = (contexts ?? []).some((c) => c.type === "COMPANY");

  async function createCompanySubmit(e: React.FormEvent) {
    e.preventDefault();
    setError(null);
    try {
      const company = await createCompany.mutateAsync({
        name: form.name.trim(),
        kraPin: form.kraPin.trim() || undefined,
        country: form.country,
        defaultCurrency: form.defaultCurrency,
      });
      companyContext.set(company.id);
      router.push("/company/overview");
    } catch (err: unknown) {
      const msg =
        (err as { response?: { data?: { message?: string } } })?.response?.data?.message ??
        "Couldn't create the company.";
      setError(msg);
    }
  }

  if (choice === "company") {
    return (
      <div className="mx-auto max-w-lg">
        <button onClick={() => setChoice(null)} className="mb-4 text-sm text-slate-500 hover:text-slate-800">
          ← Back
        </button>
        <div className="rounded-2xl border border-slate-200 bg-white p-8 shadow-sm">
          <div className="flex items-center gap-3">
            <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#2E388F] text-white">
              <Building2 className="h-5 w-5" />
            </span>
            <div>
              <h1 className="text-lg font-semibold text-slate-900">Create your company</h1>
              <p className="text-sm text-slate-500">You&apos;ll be the owner. Invite your team next.</p>
            </div>
          </div>
          <form onSubmit={createCompanySubmit} className="mt-6 space-y-4">
            <Field label="Company name">
              <input
                value={form.name}
                onChange={(e) => setForm((f) => ({ ...f, name: e.target.value }))}
                required
                autoFocus
                className="input"
                placeholder="Acme Ltd"
              />
            </Field>
            <div className="grid grid-cols-2 gap-3">
              <Field label="Country">
                <input
                  value={form.country}
                  onChange={(e) => setForm((f) => ({ ...f, country: e.target.value.toUpperCase() }))}
                  maxLength={2}
                  className="input"
                />
              </Field>
              <Field label="Currency">
                <input
                  value={form.defaultCurrency}
                  onChange={(e) => setForm((f) => ({ ...f, defaultCurrency: e.target.value.toUpperCase() }))}
                  maxLength={3}
                  className="input"
                />
              </Field>
            </div>
            <Field label="KRA PIN" hint="Optional — enables VAT claims in Kenya">
              <input
                value={form.kraPin}
                onChange={(e) => setForm((f) => ({ ...f, kraPin: e.target.value.toUpperCase() }))}
                className="input"
                placeholder="P051234567X"
              />
            </Field>
            {error ? <p className="text-sm text-rose-600">{error}</p> : null}
            <button
              type="submit"
              disabled={createCompany.isPending}
              className="flex w-full items-center justify-center gap-2 rounded-lg bg-[#2E388F] py-2.5 text-sm font-semibold text-white hover:bg-[#232a6e] disabled:opacity-60"
            >
              {createCompany.isPending ? "Creating…" : "Create company"}
            </button>
          </form>
        </div>
        <style jsx>{`
          .input {
            width: 100%;
            border-radius: 0.5rem;
            border: 1px solid #cbd5e1;
            padding: 0.5rem 0.75rem;
            font-size: 0.875rem;
            outline: none;
          }
          .input:focus {
            border-color: #94a3b8;
          }
        `}</style>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-3xl">
      <h1 className="text-2xl font-bold text-slate-900">How do you want to use Receipters?</h1>
      <p className="mt-1 text-slate-500">You can switch or add the other later — they stay separate.</p>

      <div className="mt-8 grid gap-5 sm:grid-cols-2">
        <button
          onClick={() => {
            companyContext.set(null);
            router.push("/company/overview");
          }}
          className="group flex flex-col rounded-2xl border border-slate-200 bg-white p-6 text-left shadow-sm transition hover:border-slate-300 hover:shadow-md"
        >
          <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-slate-700 text-white">
            <UserIcon className="h-6 w-6" />
          </span>
          <h2 className="mt-4 text-lg font-semibold text-slate-900">Individual</h2>
          <p className="mt-1 text-sm text-slate-500">A personal wallet for your own receipts and expenses.</p>
          <ul className="mt-4 space-y-1.5 text-sm text-slate-600">
            <Li>Your own private receipts</Li>
            <Li>Scan, store and search</Li>
          </ul>
          <span className="mt-5 inline-flex items-center gap-1 text-sm font-medium text-slate-900">
            Continue
          </span>
        </button>

        <button
          onClick={() => setChoice("company")}
          className="group flex flex-col rounded-2xl border-2 border-indigo-100 bg-white p-6 text-left shadow-sm transition hover:border-indigo-200 hover:shadow-md"
        >
          <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-[#2E388F] text-white">
            <Building2 className="h-6 w-6" />
          </span>
          <h2 className="mt-4 text-lg font-semibold text-slate-900">Company</h2>
          <p className="mt-1 text-sm text-slate-500">Shared receipts for a team, with departments and roles.</p>
          <ul className="mt-4 space-y-1.5 text-sm text-slate-600">
            <Li>Invite admins &amp; teammates</Li>
            <Li>Departments with shared receipts</Li>
            <Li>Access levels per person</Li>
          </ul>
          <span className="mt-5 inline-flex items-center gap-1 text-sm font-medium text-[#2E388F]">
            Set up a company
          </span>
        </button>
      </div>

      {hasCompanies ? (
        <div className="mt-6 rounded-xl border border-slate-200 bg-white p-4 text-sm text-slate-600">
          You already belong to a company. Use the switcher at the top to jump in.
        </div>
      ) : null}
    </div>
  );
}

function Field({ label, hint, children }: { label: string; hint?: string; children: React.ReactNode }) {
  return (
    <label className="block">
      <span className="mb-1 flex items-center gap-2 text-sm font-medium text-slate-700">
        {label}
        {hint ? <span className="text-xs font-normal text-slate-400">{hint}</span> : null}
      </span>
      {children}
    </label>
  );
}

function Li({ children }: { children: React.ReactNode }) {
  return (
    <li className="flex items-center gap-2">
      <Check className="h-4 w-4 text-emerald-500" /> {children}
    </li>
  );
}
