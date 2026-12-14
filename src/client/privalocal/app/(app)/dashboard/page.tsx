import Link from "next/link";
import { Button } from "@/components/button";
import { CopyCommand } from "@/components/copy-command";
import { JobTable } from "@/components/job-table";
import { mockAgent, mockJobs } from "@/lib/mock-data";

export const metadata = {
  title: "Dashboard",
};

export default function DashboardPage() {
  const recent = mockJobs
    .filter((j) => ["completed", "failed"].includes(j.status))
    .slice(0, 3);

  return (
    <div className="mx-auto max-w-5xl">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
        <div>
          <h1 className="font-display text-[28px] font-semibold tracking-tight text-primary">
            Dashboard
          </h1>
          <p className="mt-1 text-sm text-secondary">
            Local agent status and recent load test runs.
          </p>
        </div>
        <div className="flex items-center gap-3">
          <span className="rounded-[4px] border border-outline-variant px-2.5 py-1.5 text-xs text-secondary">
            Preview:{" "}
            {mockAgent.connected ? "Agent Connected" : "Agent Disconnected"}
          </span>
          <Button href="/tests/new">Run Test</Button>
        </div>
      </div>

      {!mockAgent.connected ? (
        <section className="mt-8 rounded-[4px] border border-outline-variant bg-surface-lowest p-5">
          <div className="flex flex-col gap-2 sm:flex-row sm:items-start sm:justify-between">
            <div>
              <h2 className="text-base font-semibold text-primary">
                Connect your local agent
              </h2>
              <p className="mt-1 max-w-2xl text-sm leading-6 text-secondary">
                No active WebSocket tunnel detected. Authenticate the CLI and
                allowlist your local target to start running tests.
              </p>
            </div>
            <Link
              href="/profile"
              className="shrink-0 text-sm text-accent hover:text-signal"
            >
              Need an API token?
            </Link>
          </div>
          <div className="mt-4 overflow-hidden rounded-[4px] bg-primary-container">
            <CopyCommand command="privalocal login" />
            <CopyCommand command="privalocal connect --allow localhost:3000" />
          </div>
        </section>
      ) : null}

      <section className="mt-10">
        <div className="mb-3 flex items-center justify-between">
          <h2 className="text-base font-semibold text-primary">Recent jobs</h2>
          <Link
            href="/history"
            className="text-sm text-accent hover:text-signal"
          >
            View all history →
          </Link>
        </div>
        <div className="rounded-[4px] border border-outline-variant bg-surface-lowest px-4 py-2">
          <JobTable jobs={recent} />
        </div>
      </section>
    </div>
  );
}
