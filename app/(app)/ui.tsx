"use client";

import { useRouter } from "next/navigation";
import { useEffect } from "react";
import { useContexts } from "@/lib/queries/company";
import { useActiveCompanyId, resolveActiveContext, roleAtLeast } from "@/lib/companyContext";

export function Card({ children, className = "" }: { children: React.ReactNode; className?: string }) {
  return <div className={`rounded-2xl border border-slate-200 bg-white shadow-sm ${className}`}>{children}</div>;
}

export function CardHeader({ title, subtitle, action }: { title: string; subtitle?: string; action?: React.ReactNode }) {
  return (
    <div className="flex items-start justify-between gap-4 border-b border-slate-100 px-5 py-4">
      <div>
        <h2 className="font-semibold text-slate-900">{title}</h2>
        {subtitle ? <p className="text-sm text-slate-500">{subtitle}</p> : null}
      </div>
      {action}
    </div>
  );
}

export function PageHeader({ title, subtitle }: { title: string; subtitle?: string }) {
  return (
    <div className="mb-6">
      <h1 className="text-xl font-semibold text-slate-900">{title}</h1>
      {subtitle ? <p className="text-sm text-slate-500">{subtitle}</p> : null}
    </div>
  );
}

export function Spinner() {
  return (
    <div className="flex justify-center p-8">
      <div className="h-6 w-6 animate-spin rounded-full border-2 border-slate-200 border-t-[#2E388F]" />
    </div>
  );
}

export function Empty({ title, hint }: { title: string; hint?: string }) {
  return (
    <div className="px-5 py-10 text-center">
      <p className="text-sm font-medium text-slate-700">{title}</p>
      {hint ? <p className="mt-1 text-sm text-slate-400">{hint}</p> : null}
    </div>
  );
}

const roleStyles: Record<string, string> = {
  OWNER: "bg-indigo-50 text-[#2E388F] border-indigo-200",
  ADMIN: "bg-amber-50 text-amber-700 border-amber-200",
  APPROVER: "bg-blue-50 text-blue-700 border-blue-200",
  EMPLOYEE: "bg-slate-50 text-slate-600 border-slate-200",
  LEAD: "bg-indigo-50 text-[#2E388F] border-indigo-200",
  MEMBER: "bg-slate-50 text-slate-600 border-slate-200",
};

export function RoleBadge({ role }: { role: string }) {
  return (
    <span className={`inline-flex rounded-full border px-2 py-0.5 text-xs font-medium ${roleStyles[role] ?? roleStyles.EMPLOYEE}`}>
      {role.charAt(0) + role.slice(1).toLowerCase()}
    </span>
  );
}

export function humanize(s: string): string {
  return s.charAt(0) + s.slice(1).toLowerCase();
}

export function formatMoney(cents: number, currency: string): string {
  try {
    return new Intl.NumberFormat(undefined, { style: "currency", currency }).format(cents / 100);
  } catch {
    return `${currency} ${(cents / 100).toFixed(2)}`;
  }
}

export function formatDate(iso: string): string {
  try {
    return new Date(iso).toLocaleDateString(undefined, { year: "numeric", month: "short", day: "numeric" });
  } catch {
    return iso;
  }
}

/**
 * Guard a company route: ensures a company is selected and the member's role
 * is sufficient. Redirects to /onboarding otherwise. Returns the companyId +
 * role once allowed.
 */
export function useCompanyGuard(minRole?: "ADMIN" | "APPROVER" | "EMPLOYEE") {
  const router = useRouter();
  const { data: contexts, isLoading } = useContexts();
  const activeCompanyId = useActiveCompanyId();
  const active = resolveActiveContext(contexts, activeCompanyId);
  const isCompany = active?.type === "COMPANY" && !!active.companyId;
  const allowed = isCompany && (minRole ? roleAtLeast(active?.role, minRole) : true);

  useEffect(() => {
    if (isLoading) return;
    if (!isCompany) router.replace("/onboarding");
  }, [isLoading, isCompany, router]);

  return {
    companyId: isCompany ? active!.companyId : null,
    role: active?.role ?? null,
    allowed: !!allowed,
    isLoading,
  };
}
