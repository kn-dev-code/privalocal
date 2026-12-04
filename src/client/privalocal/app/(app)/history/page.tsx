import { Button } from "@/components/button";
import { JobTable } from "@/components/job-table";
import { mockJobs } from "@/lib/mock-data";

export const metadata = {
  title: "History",
};

export default function HistoryPage() {
  return (
    <div className="mx-auto max-w-5xl">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
        <div>
          <h1 className="font-display text-[28px] font-semibold tracking-tight text-primary">
            History
          </h1>
          <p className="mt-1 text-sm text-secondary">
            Past load test jobs and telemetry reports. Select a row to inspect
            results.
          </p>
        </div>
        <Button href="/tests/new">Run Test</Button>
      </div>

      <div className="mt-6 flex flex-wrap gap-3">
        <select
          className="rounded-[4px] border border-outline-variant bg-surface-lowest px-3 py-2 text-sm text-on-surface"
          defaultValue="all"
          aria-label="Status filter"
        >
          <option value="all">All statuses</option>
          <option value="completed">Completed</option>
          <option value="failed">Failed</option>
          <option value="running">Running</option>
        </select>
        <select
          className="rounded-[4px] border border-outline-variant bg-surface-lowest px-3 py-2 text-sm text-on-surface"
          defaultValue="7d"
          aria-label="Date filter"
        >
          <option value="7d">Last 7 days</option>
          <option value="30d">Last 30 days</option>
          <option value="all">All time</option>
        </select>
      </div>

      <div className="mt-6 rounded-[4px] border border-outline-variant bg-surface-lowest px-4 py-2">
        <JobTable jobs={mockJobs} />
      </div>
    </div>
  );
}
