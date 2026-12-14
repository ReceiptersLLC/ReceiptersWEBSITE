import { Suspense } from "react";
import AcceptInviteClient from "./AcceptInviteClient";

export const metadata = { title: "Accept invitation" };

export default function InviteAcceptPage() {
  return (
    <Suspense fallback={<div className="p-10 text-center text-slate-500">Loading…</div>}>
      <AcceptInviteClient />
    </Suspense>
  );
}
