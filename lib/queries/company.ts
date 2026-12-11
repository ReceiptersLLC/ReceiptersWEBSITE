"use client";

import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import * as api from "@/lib/api/company";
import { fetchMe } from "@/lib/api/auth";

export function useMe() {
  return useQuery({ queryKey: ["me"], queryFn: fetchMe });
}

export function useContexts() {
  return useQuery({ queryKey: ["contexts"], queryFn: api.getContexts });
}

export function useCreateCompany() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: (req: api.CompanyRequest) => api.createCompany(req),
    onSuccess: () => qc.invalidateQueries({ queryKey: ["contexts"] }),
  });
}

export function useMembers(companyId: string | null) {
  return useQuery({
    queryKey: ["members", companyId],
    queryFn: () => api.getMembers(companyId!),
    enabled: !!companyId,
  });
}

export function useUpdateMember(companyId: string | null) {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: (v: { memberId: string; role?: api.CompanyRole; status?: api.MemberStatus }) =>
      api.updateMember(companyId!, v.memberId, { role: v.role, status: v.status }),
    onSuccess: () => qc.invalidateQueries({ queryKey: ["members", companyId] }),
  });
}

export function useRemoveMember(companyId: string | null) {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: (memberId: string) => api.removeMember(companyId!, memberId),
    onSuccess: () => qc.invalidateQueries({ queryKey: ["members", companyId] }),
  });
}

export function useInvites(companyId: string | null) {
  return useQuery({
    queryKey: ["invites", companyId],
    queryFn: () => api.getInvites(companyId!),
    enabled: !!companyId,
  });
}

export function useCreateInvite(companyId: string | null) {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: (req: api.InviteRequest) => api.createInvite(companyId!, req),
    onSuccess: () => qc.invalidateQueries({ queryKey: ["invites", companyId] }),
  });
}

export function useDepartments(companyId: string | null) {
  return useQuery({
    queryKey: ["departments", companyId],
    queryFn: () => api.getDepartments(companyId!),
    enabled: !!companyId,
  });
}

export function useCreateDepartment(companyId: string | null) {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: (body: { name: string; description?: string }) => api.createDepartment(companyId!, body),
    onSuccess: () => qc.invalidateQueries({ queryKey: ["departments", companyId] }),
  });
}

export function useDepartmentMembers(companyId: string | null, departmentId: string | null) {
  return useQuery({
    queryKey: ["department-members", companyId, departmentId],
    queryFn: () => api.getDepartmentMembers(companyId!, departmentId!),
    enabled: !!companyId && !!departmentId,
  });
}

export function useAddDepartmentMember(companyId: string | null, departmentId: string | null) {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: (body: { userUuid: string; role: api.DepartmentRole }) =>
      api.addDepartmentMember(companyId!, departmentId!, body),
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: ["department-members", companyId, departmentId] });
      qc.invalidateQueries({ queryKey: ["departments", companyId] });
    },
  });
}

export function useRemoveDepartmentMember(companyId: string | null, departmentId: string | null) {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: (memberId: string) => api.removeDepartmentMember(companyId!, departmentId!, memberId),
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: ["department-members", companyId, departmentId] });
      qc.invalidateQueries({ queryKey: ["departments", companyId] });
    },
  });
}

export function useDepartmentReceipts(companyId: string | null, departmentId: string | null) {
  return useQuery({
    queryKey: ["department-receipts", companyId, departmentId],
    queryFn: () => api.getDepartmentReceipts(companyId!, departmentId!),
    enabled: !!companyId && !!departmentId,
  });
}

export function useInviteToDepartment(companyId: string | null, departmentId: string | null) {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: (req: api.InviteRequest) => api.inviteToDepartment(companyId!, departmentId!, req),
    onSuccess: () => qc.invalidateQueries({ queryKey: ["invites", companyId] }),
  });
}
