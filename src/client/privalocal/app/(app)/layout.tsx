import { Suspense } from "react";
import { AppShell } from "@/components/app-shell";
import { mockAgent } from "@/lib/mock-data";
import { requireSession } from "@/lib/session";

async function AuthenticatedApp({ children }: { children: React.ReactNode }) {
  await requireSession();

  return (
    <AppShell
      agentConnected={mockAgent.connected}
      hostname={mockAgent.hostname}
    >
      {children}
    </AppShell>
  );
}

export default function AuthenticatedLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <Suspense
      fallback={
        <div className="dot-grid min-h-screen p-6 text-sm text-secondary">
          Loading…
        </div>
      }
    >
      <AuthenticatedApp>{children}</AuthenticatedApp>
    </Suspense>
  );
}
