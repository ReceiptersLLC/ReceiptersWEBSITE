"use client";

import { use, useState } from "react";
import Link from "next/link";
import { ArrowLeft, UserPlus, Trash2, Receipt } from "lucide-react";
import type { DepartmentRole } from "@/lib/api/company";
import {
  useDepartmentMembers,
  useDepartmentReceipts,
  useInviteToDepartment,
  useMembers,
  useAddDepartmentMember,
  useRemoveDepartmentMember,
} from "@/lib/queries/company";
import {
  Card,
  CardHeader,
  Empty,
  RoleBadge,
  Spinner,
  formatDate,
  formatMoney,
  useCompanyGuard,
} from "../../../ui";

export default function DepartmentDetailPage({ params }: { params: Promise<{ id: string }> }) {
  const { id: departmentId } = use(params);
  const { companyId, allowed, isLoading } = useCompanyGuard("APPROVER");

  const members = useDepartmentMembers(companyId, departmentId);
  const receipts = useDepartmentReceipts(companyId, departmentId);
  const companyMembers = useMembers(companyId);
  const addMember = useAddDepartmentMember(companyId, departmentId);
  const removeMember = useRemoveDepartmentMember(companyId, departmentId);
  const invite = useInviteToDepartment(companyId, departmentId);

  const [addUuid, setAddUuid] = useState("");
  const [addRole, setAddRole] = useState<DepartmentRole>("MEMBER");
  const [email, setEmail] = useState("");
  const [inviteRole, setInviteRole] = useState<DepartmentRole>("MEMBER");
  const [msg, setMsg] = useState<string | null>(null);

  if (isLoading) return <Spinner />;
  if (!allowed) return null;

  // Company members not already in the department (candidates to add).
  const inDept = new Set((members.data ?? []).map((m) => m.userUuid));
  const candidates = (companyMembers.data ?? []).filter((m) => !inDept.has(m.userUuid));

  async function doAdd(e: React.FormEvent) {
    e.preventDefault();
    setMsg(null);
    if (!addUuid) return;
    try {
      await addMember.mutateAsync({ userUuid: addUuid, role: addRole });
      setAddUuid("");
    } catch (err: unknown) {
      setMsg((err as { response?: { data?: { message?: string } } })?.response?.data?.message ?? "Couldn't add member.");
    }
  }

  async function doInvite(e: React.FormEvent) {
    e.preventDefault();
    setMsg(null);
    try {
      await invite.mutateAsync({ email: email.trim(), role: "EMPLOYEE", deptRole: inviteRole });
      setEmail("");
      setMsg("Invite sent.");
    } catch (err: unknown) {
      setMsg((err as { response?: { data?: { message?: string } } })?.response?.data?.message ?? "Couldn't send invite.");
    }
  }

  return (
    <div className="space-y-6">
      <Link href="/company/departments" className="inline-flex items-center gap-1 text-sm text-slate-500 hover:text-slate-800">
        <ArrowLeft className="h-4 w-4" /> Departments
      </Link>

      {msg ? <p className="text-sm text-slate-600">{msg}</p> : null}

      <div className="grid gap-6 lg:grid-cols-2">
        <Card>
          <CardHeader title="Members" subtitle="People who can see this department's shared receipts" />
          <form onSubmit={doAdd} className="flex flex-wrap items-end gap-2 border-b border-slate-100 px-5 py-4">
            <label className="flex-1 min-w-[180px]">
              <span className="mb-1 block text-xs font-medium text-slate-600">Add existing member</span>
              <select
                value={addUuid}
                onChange={(e) => setAddUuid(e.target.value)}
                className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm"
              >
                <option value="">Select…</option>
                {candidates.map((m) => (
                  <option key={m.userUuid} value={m.userUuid}>
                    {m.name || m.email}
                  </option>
                ))}
              </select>
            </label>
            <select
              value={addRole}
              onChange={(e) => setAddRole(e.target.value as DepartmentRole)}
              className="rounded-lg border border-slate-300 px-3 py-2 text-sm"
            >
              <option value="MEMBER">Member</option>
              <option value="LEAD">Lead</option>
            </select>
            <button
              type="submit"
              disabled={!addUuid || addMember.isPending}
              className="rounded-lg bg-slate-800 px-3 py-2 text-sm font-medium text-white hover:bg-slate-900 disabled:opacity-50"
            >
              Add
            </button>
          </form>
          {members.isLoading ? (
            <Spinner />
          ) : (members.data ?? []).length === 0 ? (
            <Empty title="No members yet" />
          ) : (
            <ul className="divide-y divide-slate-100">
              {(members.data ?? []).map((m) => (
                <li key={m.id} className="flex items-center justify-between px-5 py-3">
                  <div>
                    <p className="text-sm font-medium text-slate-900">{m.name || m.email}</p>
                    <p className="text-xs text-slate-500">{m.email}</p>
                  </div>
                  <div className="flex items-center gap-3">
                    <RoleBadge role={m.role} />
                    <button
                      onClick={() => {
                        if (window.confirm(`Remove ${m.name || m.email} from this department?`)) removeMember.mutate(m.id);
                      }}
                      className="rounded p-1 text-rose-600 hover:bg-rose-50"
                      aria-label="Remove"
                    >
                      <Trash2 className="h-4 w-4" />
                    </button>
                  </div>
                </li>
              ))}
            </ul>
          )}

          <form onSubmit={doInvite} className="flex flex-wrap items-end gap-2 border-t border-slate-100 px-5 py-4">
            <label className="flex-1 min-w-[180px]">
              <span className="mb-1 block text-xs font-medium text-slate-600">Invite someone new by email</span>
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="person@company.com"
                className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm"
              />
            </label>
            <select
              value={inviteRole}
              onChange={(e) => setInviteRole(e.target.value as DepartmentRole)}
              className="rounded-lg border border-slate-300 px-3 py-2 text-sm"
            >
              <option value="MEMBER">Member</option>
              <option value="LEAD">Lead</option>
            </select>
            <button
              type="submit"
              disabled={invite.isPending}
              className="flex items-center gap-1.5 rounded-lg bg-[#2E388F] px-3 py-2 text-sm font-semibold text-white hover:bg-[#232a6e] disabled:opacity-60"
            >
              <UserPlus className="h-4 w-4" /> Invite
            </button>
          </form>
        </Card>

        <Card>
          <CardHeader title="Shared receipts" subtitle="Receipts pooled into this department" />
          {receipts.isLoading ? (
            <Spinner />
          ) : (receipts.data ?? []).length === 0 ? (
            <Empty title="No shared receipts yet" hint="Receipts assigned to this department appear here." />
          ) : (
            <ul className="divide-y divide-slate-100">
              {(receipts.data ?? []).map((r) => (
                <li key={r.id} className="flex items-center justify-between px-5 py-3">
                  <div className="flex items-center gap-3">
                    <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-slate-100 text-slate-500">
                      <Receipt className="h-4 w-4" />
                    </span>
                    <div>
                      <p className="text-sm font-medium text-slate-900">{r.receiptNo || "Receipt"}</p>
                      <p className="text-xs text-slate-500">
                        {formatDate(r.date)}
                        {r.submittedBy ? ` · ${r.submittedBy}` : ""}
                      </p>
                    </div>
                  </div>
                  <span className="text-sm font-semibold text-slate-900">{formatMoney(r.amountCents, r.currency)}</span>
                </li>
              ))}
            </ul>
          )}
        </Card>
      </div>
    </div>
  );
}
