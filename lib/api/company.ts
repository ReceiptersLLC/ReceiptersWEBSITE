"use client";

import { engineApi } from "@/lib/engineApi";
import { publicApi } from "@/lib/publicApi";

export type CompanyRole = "OWNER" | "ADMIN" | "APPROVER" | "EMPLOYEE";
export type MemberStatus = "INVITED" | "ACTIVE" | "SUSPENDED";
export type DepartmentRole = "LEAD" | "MEMBER";

export interface AccountContext {
  type: "PERSONAL" | "COMPANY";
  companyId: string | null;
  name: string;
  role: CompanyRole | null;
}

export interface Company {
  id: string;
  name: string;
  legalName?: string | null;
  kraPin?: string | null;
  vatNumber?: string | null;
  country: string;
  defaultCurrency: string;
}

export interface CompanyRequest {
  name: string;
  legalName?: string;
  kraPin?: string;
  vatNumber?: string;
  country?: string;
  defaultCurrency?: string;
}

export interface Member {
  id: string;
  userUuid: string;
  name: string;
  email: string;
  phoneNumber?: string | null;
  role: CompanyRole;
  status: MemberStatus;
  joinedAt: string;
}

export interface Invite {
  id: string;
  phoneNumber?: string | null;
  email?: string | null;
  role: CompanyRole;
  departmentId?: string | null;
  departmentName?: string | null;
  deptRole?: DepartmentRole | null;
  token: string;
  expiresAt: string;
  acceptedAt?: string | null;
}

export interface InviteRequest {
  phoneNumber?: string;
  email?: string;
  role: CompanyRole;
  departmentId?: string;
  deptRole?: DepartmentRole;
}

export interface Department {
  id: string;
  companyId: string;
  name: string;
  description?: string | null;
  active: boolean;
  memberCount: number;
  createdAt: string;
}

export interface DepartmentMember {
  id: string;
  userUuid: string;
  name: string;
  email: string;
  role: DepartmentRole;
  createdAt: string;
}

export interface DepartmentReceipt {
  id: string;
  receiptNo?: string | null;
  date: string;
  amountCents: number;
  currency: string;
  submittedBy?: string | null;
}

export interface InvitePreview {
  companyName: string;
  role: CompanyRole;
  departmentName?: string | null;
  email?: string | null;
  expired: boolean;
  accepted: boolean;
}

// --- contexts ---
export async function getContexts(): Promise<AccountContext[]> {
  const { data } = await engineApi.get<AccountContext[]>("/v1/me/contexts");
  return data;
}

// --- company ---
export async function createCompany(req: CompanyRequest): Promise<Company> {
  const { data } = await engineApi.post<Company>("/v1/companies", req);
  return data;
}
export async function getCompany(id: string): Promise<Company> {
  const { data } = await engineApi.get<Company>(`/v1/companies/${id}`);
  return data;
}

// --- members ---
export async function getMembers(companyId: string): Promise<Member[]> {
  const { data } = await engineApi.get<Member[]>(`/v1/companies/${companyId}/members`);
  return data;
}
export async function updateMember(
  companyId: string,
  memberId: string,
  body: { role?: CompanyRole; status?: MemberStatus }
): Promise<Member> {
  const { data } = await engineApi.patch<Member>(`/v1/companies/${companyId}/members/${memberId}`, body);
  return data;
}
export async function removeMember(companyId: string, memberId: string): Promise<void> {
  await engineApi.delete(`/v1/companies/${companyId}/members/${memberId}`);
}

// --- invites ---
export async function getInvites(companyId: string): Promise<Invite[]> {
  const { data } = await engineApi.get<Invite[]>(`/v1/companies/${companyId}/invites`);
  return data;
}
export async function createInvite(companyId: string, req: InviteRequest): Promise<Invite> {
  const { data } = await engineApi.post<Invite>(`/v1/companies/${companyId}/invites`, req);
  return data;
}
export async function previewInvite(token: string): Promise<InvitePreview> {
  // Public — invitees preview before they have a session.
  const { data } = await publicApi.get<InvitePreview>(`/v1/invites/preview`, { params: { token } });
  return data;
}
export async function acceptInvite(token: string): Promise<Member> {
  const { data } = await engineApi.post<Member>(`/v1/invites/accept`, { token });
  return data;
}

// --- departments ---
export async function getDepartments(companyId: string): Promise<Department[]> {
  const { data } = await engineApi.get<Department[]>(`/v1/companies/${companyId}/departments`);
  return data;
}
export async function createDepartment(
  companyId: string,
  body: { name: string; description?: string }
): Promise<Department> {
  const { data } = await engineApi.post<Department>(`/v1/companies/${companyId}/departments`, body);
  return data;
}
export async function deactivateDepartment(companyId: string, departmentId: string): Promise<void> {
  await engineApi.delete(`/v1/companies/${companyId}/departments/${departmentId}`);
}
export async function getDepartmentMembers(
  companyId: string,
  departmentId: string
): Promise<DepartmentMember[]> {
  const { data } = await engineApi.get<DepartmentMember[]>(
    `/v1/companies/${companyId}/departments/${departmentId}/members`
  );
  return data;
}
export async function addDepartmentMember(
  companyId: string,
  departmentId: string,
  body: { userUuid: string; role: DepartmentRole }
): Promise<DepartmentMember> {
  const { data } = await engineApi.post<DepartmentMember>(
    `/v1/companies/${companyId}/departments/${departmentId}/members`,
    body
  );
  return data;
}
export async function removeDepartmentMember(
  companyId: string,
  departmentId: string,
  memberId: string
): Promise<void> {
  await engineApi.delete(`/v1/companies/${companyId}/departments/${departmentId}/members/${memberId}`);
}
export async function getDepartmentReceipts(
  companyId: string,
  departmentId: string
): Promise<DepartmentReceipt[]> {
  const { data } = await engineApi.get<DepartmentReceipt[]>(
    `/v1/companies/${companyId}/departments/${departmentId}/receipts`
  );
  return data;
}
export async function inviteToDepartment(
  companyId: string,
  departmentId: string,
  req: InviteRequest
): Promise<Invite> {
  const { data } = await engineApi.post<Invite>(
    `/v1/companies/${companyId}/departments/${departmentId}/invites`,
    req
  );
  return data;
}
