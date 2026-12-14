"use client";

import { useState } from "react";
import { Copy, Trash2, UserPlus, Check } from "lucide-react";
import type { CompanyRole, DepartmentRole } from "@/lib/api/company";
import { useSession } from "@/lib/auth/SessionContext";
import { roleAtLeast } from "@/lib/companyContext";
import {
  useCreateInvite,
  useDepartments,
  useInvites,
  useMembers,
  useRemoveMember,
  useUpdateMember,
} from "@/lib/queries/company";
import {
  Card,
  CardHeader,
  Empty,
  PageHeader,
  RoleBadge,
  Spinner,
  formatDate,
  humanize,
  useCompanyGuard,
} from "../../ui";

const ASSIGNABLE: { value: CompanyRole; label: string; hint: string }[] = [
  { value: "ADMIN", label: "Admin", hint: "Full access — manage everyone, like an owner" },
  { value: "APPROVER", label: "Approver", hint: "Sees all company receipts" },
  { value: "EMPLOYEE", label: "Employee", hint: "Sees only their own wallet (or a department)" },
];

export default function TeamPage() {
  const { companyId, role, allowed, isLoading } = useCompanyGuard("APPROVER");
  const isAdmin = roleAtLeast(role, "ADMIN");
  const members = useMembers(companyId);
  const invites = useInvites(companyId);
  const updateMember = useUpdateMember(companyId);
  const removeMember = useRemoveMember(companyId);
  const myUuid = useSession().userId ?? undefined;

  if (isLoading) return <Spinner />;
  if (!allowed) return null;

  return (
    <div className="space-y-6">
      <PageHeader title="Team" subtitle="Members, access levels and invites" />

      <Card>
        <CardHeader title="Members" />
        {members.isLoading ? (
          <Spinner />
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full min-w-[720px] text-sm">
              <thead>
                <tr className="border-b border-slate-100 text-left text-xs uppercase tracking-wide text-slate-400">
                  <th className="px-5 py-3 font-medium">Member</th>
                  <th className="px-5 py-3 font-medium">Access level</th>
                  <th className="px-5 py-3 font-medium">Status</th>
                  <th className="px-5 py-3 font-medium">Joined</th>
                  {isAdmin ? <th className="px-5 py-3 text-right font-medium">Actions</th> : null}
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {(members.data ?? []).map((m) => {
                  const isOwner = m.role === "OWNER";
                  const isSelf = m.userUuid === myUuid;
                  const editable = isAdmin && !isOwner && !isSelf;
                  return (
                    <tr key={m.id}>
                      <td className="px-5 py-3">
                        <p className="font-medium text-slate-900">{m.name || "—"}</p>
                        <p className="text-xs text-slate-500">
                          {m.email}
                          {m.phoneNumber ? ` · ${m.phoneNumber}` : ""}
                        </p>
                      </td>
                      <td className="px-5 py-3">
                        {editable ? (
                          <select
                            value={m.role}
                            disabled={updateMember.isPending}
                            onChange={(e) => updateMember.mutate({ memberId: m.id, role: e.target.value as CompanyRole })}
                            className="rounded-lg border border-slate-300 px-2 py-1.5 text-sm"
                          >
                            {ASSIGNABLE.map((r) => (
                              <option key={r.value} value={r.value}>
                                {r.label}
                              </option>
                            ))}
                          </select>
                        ) : (
                          <RoleBadge role={m.role} />
                        )}
                      </td>
                      <td className="px-5 py-3">
                        <span
                          className={`inline-flex rounded-full px-2 py-0.5 text-xs font-medium ${
                            m.status === "ACTIVE"
                              ? "bg-emerald-50 text-emerald-700"
                              : m.status === "SUSPENDED"
                                ? "bg-rose-50 text-rose-700"
                                : "bg-amber-50 text-amber-700"
                          }`}
                        >
                          {humanize(m.status)}
                        </span>
                      </td>
                      <td className="px-5 py-3 text-slate-600">{formatDate(m.joinedAt)}</td>
                      {isAdmin ? (
                        <td className="px-5 py-3">
                          {editable ? (
                            <div className="flex justify-end gap-2">
                              <button
                                disabled={updateMember.isPending}
                                onClick={() =>
                                  updateMember.mutate({
                                    memberId: m.id,
                                    status: m.status === "SUSPENDED" ? "ACTIVE" : "SUSPENDED",
                                  })
                                }
                                className="rounded-lg border border-slate-200 px-3 py-1.5 text-xs font-medium text-slate-700 hover:bg-slate-50"
                              >
                                {m.status === "SUSPENDED" ? "Activate" : "Suspend"}
                              </button>
                              <button
                                disabled={removeMember.isPending}
                                onClick={() => {
                                  if (window.confirm(`Remove ${m.name} from the company?`)) removeMember.mutate(m.id);
                                }}
                                className="rounded-lg px-2 py-1.5 text-xs text-rose-600 hover:bg-rose-50"
                                aria-label={`Remove ${m.name}`}
                              >
                                <Trash2 className="h-4 w-4" />
                              </button>
                            </div>
                          ) : null}
                        </td>
                      ) : null}
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        )}
      </Card>

      <Card>
        <CardHeader title="Invites" subtitle="Invite teammates by email — they get a link to accept" />
        {isAdmin ? <InviteForm companyId={companyId} /> : null}
        {invites.isLoading ? (
          <Spinner />
        ) : (invites.data ?? []).length === 0 ? (
          <Empty title="No invites yet" />
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full min-w-[640px] text-sm">
              <thead>
                <tr className="border-b border-slate-100 text-left text-xs uppercase tracking-wide text-slate-400">
                  <th className="px-5 py-3 font-medium">Contact</th>
                  <th className="px-5 py-3 font-medium">Access</th>
                  <th className="px-5 py-3 font-medium">Department</th>
                  <th className="px-5 py-3 font-medium">Link</th>
                  <th className="px-5 py-3 font-medium">Status</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {(invites.data ?? []).map((inv) => {
                  const expired = !inv.acceptedAt && new Date(inv.expiresAt) < new Date();
                  const link = `${typeof window !== "undefined" ? window.location.origin : ""}/invite/accept?token=${inv.token}`;
                  return (
                    <tr key={inv.id}>
                      <td className="px-5 py-3 text-slate-700">{inv.email || inv.phoneNumber || "—"}</td>
                      <td className="px-5 py-3">
                        <RoleBadge role={inv.role} />
                      </td>
                      <td className="px-5 py-3 text-slate-600">{inv.departmentName ?? "—"}</td>
                      <td className="px-5 py-3">
                        <CopyLink link={link} />
                      </td>
                      <td className="px-5 py-3">
                        <span
                          className={`inline-flex rounded-full px-2 py-0.5 text-xs font-medium ${
                            inv.acceptedAt
                              ? "bg-emerald-50 text-emerald-700"
                              : expired
                                ? "bg-rose-50 text-rose-700"
                                : "bg-amber-50 text-amber-700"
                          }`}
                        >
                          {inv.acceptedAt ? "Accepted" : expired ? "Expired" : "Pending"}
                        </span>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        )}
      </Card>
    </div>
  );
}

function InviteForm({ companyId }: { companyId: string | null }) {
  const createInvite = useCreateInvite(companyId);
  const departments = useDepartments(companyId);
  const [email, setEmail] = useState("");
  const [role, setRole] = useState<CompanyRole>("EMPLOYEE");
  const [departmentId, setDepartmentId] = useState("");
  const [deptRole, setDeptRole] = useState<DepartmentRole>("MEMBER");
  const [error, setError] = useState<string | null>(null);

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    setError(null);
    try {
      await createInvite.mutateAsync({
        email: email.trim(),
        role,
        departmentId: departmentId || undefined,
        deptRole: departmentId ? deptRole : undefined,
      });
      setEmail("");
    } catch (err: unknown) {
      setError(
        (err as { response?: { data?: { message?: string } } })?.response?.data?.message ?? "Couldn't send the invite."
      );
    }
  }

  return (
    <form onSubmit={submit} className="border-b border-slate-100 px-5 py-4">
      <div className="flex flex-wrap items-end gap-3">
        <label className="flex-1 min-w-[220px]">
          <span className="mb-1 block text-xs font-medium text-slate-600">Email</span>
          <input
            type="email"
            required
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="teammate@company.com"
            className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm"
          />
        </label>
        <label>
          <span className="mb-1 block text-xs font-medium text-slate-600">Access level</span>
          <select
            value={role}
            onChange={(e) => setRole(e.target.value as CompanyRole)}
            className="rounded-lg border border-slate-300 px-3 py-2 text-sm"
          >
            {ASSIGNABLE.map((r) => (
              <option key={r.value} value={r.value}>
                {r.label}
              </option>
            ))}
          </select>
        </label>
        <label>
          <span className="mb-1 block text-xs font-medium text-slate-600">Department (optional)</span>
          <select
            value={departmentId}
            onChange={(e) => setDepartmentId(e.target.value)}
            className="rounded-lg border border-slate-300 px-3 py-2 text-sm"
          >
            <option value="">None</option>
            {(departments.data ?? []).map((d) => (
              <option key={d.id} value={d.id}>
                {d.name}
              </option>
            ))}
          </select>
        </label>
        {departmentId ? (
          <label>
            <span className="mb-1 block text-xs font-medium text-slate-600">In department</span>
            <select
              value={deptRole}
              onChange={(e) => setDeptRole(e.target.value as DepartmentRole)}
              className="rounded-lg border border-slate-300 px-3 py-2 text-sm"
            >
              <option value="MEMBER">Member</option>
              <option value="LEAD">Lead (can invite)</option>
            </select>
          </label>
        ) : null}
        <button
          type="submit"
          disabled={createInvite.isPending}
          className="flex items-center gap-2 rounded-lg bg-[#2E388F] px-4 py-2 text-sm font-semibold text-white hover:bg-[#232a6e] disabled:opacity-60"
        >
          <UserPlus className="h-4 w-4" /> {createInvite.isPending ? "Sending…" : "Send invite"}
        </button>
      </div>
      <p className="mt-2 text-xs text-slate-400">
        {ASSIGNABLE.find((r) => r.value === role)?.hint}
      </p>
      {error ? <p className="mt-2 text-sm text-rose-600">{error}</p> : null}
    </form>
  );
}

function CopyLink({ link }: { link: string }) {
  const [copied, setCopied] = useState(false);
  return (
    <button
      onClick={() => {
        navigator.clipboard?.writeText(link);
        setCopied(true);
        setTimeout(() => setCopied(false), 1500);
      }}
      className="inline-flex items-center gap-1 rounded-lg border border-slate-200 px-2 py-1 text-xs text-slate-600 hover:bg-slate-50"
    >
      {copied ? <Check className="h-3.5 w-3.5 text-emerald-600" /> : <Copy className="h-3.5 w-3.5" />}
      {copied ? "Copied" : "Copy link"}
    </button>
  );
}
