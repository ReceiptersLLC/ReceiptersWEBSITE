"use client";

import Link from "next/link";
import { Users, Building2, Mail } from "lucide-react";
import { useDepartments, useInvites, useMembers } from "@/lib/queries/company";
import { useContexts } from "@/lib/queries/company";
import { useActiveCompanyId, resolveActiveContext } from "@/lib/companyContext";
import { Card, PageHeader, Spinner, useCompanyGuard } from "../../ui";

export default function OverviewPage() {
  const { companyId, allowed, isLoading } = useCompanyGuard();
  const { data: contexts } = useContexts();
  const activeCompanyId = useActiveCompanyId();
  const active = resolveActiveContext(contexts, activeCompanyId);

  const members = useMembers(companyId);
  const departments = useDepartments(companyId);
  const invites = useInvites(companyId);

  if (isLoading) return <Spinner />;
  if (!allowed) return null;

  const pendingInvites = (invites.data ?? []).filter((i) => !i.acceptedAt);

  return (
    <div>
      <PageHeader title={active?.name ?? "Company"} subtitle={`You're signed in as ${active?.role?.toLowerCase() ?? "member"}.`} />

      <div className="grid gap-4 sm:grid-cols-3">
        <Stat label="Members" value={members.data?.length} href="/company/team" icon={<Users className="h-5 w-5" />} />
        <Stat label="Departments" value={departments.data?.length} href="/company/departments" icon={<Building2 className="h-5 w-5" />} />
        <Stat label="Pending invites" value={pendingInvites.length} href="/company/team" icon={<Mail className="h-5 w-5" />} />
      </div>

      <div className="mt-6 grid gap-4 sm:grid-cols-2">
        <Card className="p-5">
          <div className="flex items-center gap-3">
            <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-indigo-50 text-[#2E388F]">
              <Users className="h-5 w-5" />
            </span>
            <div>
              <h3 className="font-semibold text-slate-900">Invite your team</h3>
              <p className="text-sm text-slate-500">Add admins, approvers or wallet-only members.</p>
            </div>
          </div>
          <Link href="/company/team" className="mt-4 inline-flex items-center gap-1 text-sm font-medium text-[#2E388F]">
            Go to Team
          </Link>
        </Card>
        <Card className="p-5">
          <div className="flex items-center gap-3">
            <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-indigo-50 text-[#2E388F]">
              <Building2 className="h-5 w-5" />
            </span>
            <div>
              <h3 className="font-semibold text-slate-900">Organise departments</h3>
              <p className="text-sm text-slate-500">Group members and pool their receipts.</p>
            </div>
          </div>
          <Link href="/company/departments" className="mt-4 inline-flex items-center gap-1 text-sm font-medium text-[#2E388F]">
            Go to Departments
          </Link>
        </Card>
      </div>
    </div>
  );
}

function Stat({ label, value, href, icon }: { label: string; value?: number; href: string; icon: React.ReactNode }) {
  return (
    <Link href={href} className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm transition hover:border-slate-300">
      <div className="flex items-center justify-between">
        <span className="text-sm font-medium text-slate-500">{label}</span>
        <span className="text-slate-300">{icon}</span>
      </div>
      <p className="mt-2 text-3xl font-bold text-slate-900">{value ?? "—"}</p>
    </Link>
  );
}
