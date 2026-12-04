import type { JobStatus } from "@/lib/mock-data";

const jobStyles: Record<JobStatus, string> = {
  completed: "bg-success-container text-on-success-container",
  running: "bg-signal-soft text-accent",
  queued: "bg-secondary-container text-primary",
  failed: "bg-error-container text-on-error-container",
  canceled: "bg-warning-container text-on-warning-container",
};

export function JobStatusBadge({ status }: { status: JobStatus }) {
  return (
    <span
      className={`inline-flex rounded-[4px] px-2 py-0.5 text-[11px] font-semibold capitalize ${jobStyles[status]}`}
    >
      {status}
    </span>
  );
}

export function AgentStatus({
  connected,
  hostname,
}: {
  connected: boolean;
  hostname?: string;
}) {
  return (
    <div className="flex flex-col gap-0.5">
      <div className="flex items-center gap-2 text-sm text-on-surface">
        <span
          className={`size-2 rounded-full ${connected ? "bg-success" : "bg-outline"}`}
          aria-hidden
        />
        <span>{connected ? "Agent Connected" : "Agent Disconnected"}</span>
      </div>
      {connected && hostname ? (
        <span className="pl-4 font-mono text-xs text-on-surface-variant">
          {hostname}
        </span>
      ) : null}
    </div>
  );
}
