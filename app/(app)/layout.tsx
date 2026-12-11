import { QueryProvider } from "@/lib/providers/QueryProvider";
import { SessionProvider } from "@/lib/auth/SessionContext";
import { getSession } from "@/lib/auth/server";
import ConsoleShell from "./ConsoleShell";

export const metadata = {
  title: "Console",
};

// Reads the sealed session cookie, so the console is rendered per-request.
export const dynamic = "force-dynamic";

export default async function AppLayout({ children }: { children: React.ReactNode }) {
  const session = await getSession();
  const authenticated = !!session.accessToken;
  const userId = session.userId ?? null;

  return (
    <SessionProvider value={{ authenticated, userId }}>
      <QueryProvider>
        <ConsoleShell initialAuthed={authenticated}>{children}</ConsoleShell>
      </QueryProvider>
    </SessionProvider>
  );
}
