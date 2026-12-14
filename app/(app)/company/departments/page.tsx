"use client";

import { useState } from "react";
import Link from "next/link";
import { Building2, Plus, Users } from "lucide-react";
import { roleAtLeast } from "@/lib/companyContext";
import { useCreateDepartment, useDepartments } from "@/lib/queries/company";
import { Card, Empty, PageHeader, Spinner, useCompanyGuard } from "../../ui";

export default function DepartmentsPage() {
  const { companyId, role, allowed, isLoading } = useCompanyGuard("APPROVER");
  const canManage = roleAtLeast(role, "ADMIN");
  const departments = useDepartments(companyId);
  const createDepartment = useCreateDepartment(companyId);
  const [name, setName] = useState("");
  const [description, setDescription] = useState("");
  const [open, setOpen] = useState(false);
  const [error, setError] = useState<string | null>(null);

  if (isLoading) return <Spinner />;
  if (!allowed) return null;

  async function create(e: React.FormEvent) {
    e.preventDefault();
    setError(null);
    try {
      await createDepartment.mutateAsync({ name: name.trim(), description: description.trim() || undefined });
      setName("");
      setDescription("");
      setOpen(false);
    } catch (err: unknown) {
      setError(
        (err as { response?: { data?: { message?: string } } })?.response?.data?.message ?? "Couldn't create the department."
      );
    }
  }

  return (
    <div>
      <div className="mb-6 flex items-center justify-between">
        <PageHeader title="Departments" subtitle="Group members and pool their receipts into a shared view" />
        {canManage ? (
          <button
            onClick={() => setOpen((o) => !o)}
            className="flex items-center gap-2 rounded-lg bg-[#2E388F] px-4 py-2 text-sm font-semibold text-white hover:bg-[#232a6e]"
          >
            <Plus className="h-4 w-4" /> New department
          </button>
        ) : null}
      </div>

      {open ? (
        <Card className="mb-5 p-5">
          <form onSubmit={create} className="flex flex-wrap items-end gap-3">
            <label className="flex-1 min-w-[200px]">
              <span className="mb-1 block text-xs font-medium text-slate-600">Name</span>
              <input
                required
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Finance"
                className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm"
              />
            </label>
            <label className="flex-1 min-w-[200px]">
              <span className="mb-1 block text-xs font-medium text-slate-600">Description (optional)</span>
              <input
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm"
              />
            </label>
            <button
              type="submit"
              disabled={createDepartment.isPending}
              className="rounded-lg bg-[#2E388F] px-4 py-2 text-sm font-semibold text-white hover:bg-[#232a6e] disabled:opacity-60"
            >
              {createDepartment.isPending ? "Creating…" : "Create"}
            </button>
          </form>
          {error ? <p className="mt-2 text-sm text-rose-600">{error}</p> : null}
        </Card>
      ) : null}

      {departments.isLoading ? (
        <Spinner />
      ) : (departments.data ?? []).length === 0 ? (
        <Card>
          <Empty title="No departments yet" hint={canManage ? "Create one to start pooling receipts." : undefined} />
        </Card>
      ) : (
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {(departments.data ?? []).map((d) => (
            <Link
              key={d.id}
              href={`/company/departments/${d.id}`}
              className="group rounded-2xl border border-slate-200 bg-white p-5 shadow-sm transition hover:border-slate-300 hover:shadow-md"
            >
              <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-indigo-50 text-[#2E388F]">
                <Building2 className="h-5 w-5" />
              </span>
              <h3 className="mt-3 font-semibold text-slate-900">{d.name}</h3>
              {d.description ? <p className="mt-0.5 text-sm text-slate-500">{d.description}</p> : null}
              <div className="mt-4 flex items-center justify-between text-sm text-slate-500">
                <span className="inline-flex items-center gap-1">
                  <Users className="h-4 w-4" /> {d.memberCount} member{d.memberCount === 1 ? "" : "s"}
                </span>
              </div>
            </Link>
          ))}
        </div>
      )}
    </div>
  );
}
