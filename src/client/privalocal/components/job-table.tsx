import Link from "next/link";
import { JobStatusBadge } from "@/components/status-badge";
import type { Job } from "@/lib/mock-data";

export function JobTable({ jobs }: { jobs: Job[] }) {
  return (
    <div className="overflow-x-auto">
      <table className="w-full min-w-[640px] border-collapse text-left">
        <thead>
          <tr className="border-b border-outline-variant text-xs font-medium text-on-surface-variant">
            <th className="px-0 py-3 font-medium">Target</th>
            <th className="px-3 py-3 font-medium">Status</th>
            <th className="px-3 py-3 font-medium">Created</th>
            <th className="px-0 py-3 text-right font-medium">p95</th>
          </tr>
        </thead>
        <tbody>
          {jobs.map((job) => (
            <tr
              key={job.id}
              className="border-b border-outline-variant/80 last:border-b-0 hover:bg-surface-low/80"
            >
              <td className="px-0 py-3.5 font-mono text-[13px] text-on-surface">
                <Link href={`/tests/${job.id}`} className="hover:text-accent">
                  <span className="text-on-surface-variant">{job.method}</span>{" "}
                  {job.target}
                </Link>
              </td>
              <td className="px-3 py-3.5">
                <JobStatusBadge status={job.status} />
              </td>
              <td className="px-3 py-3.5 text-sm text-on-surface-variant">
                {job.createdLabel}
              </td>
              <td className="tabular px-0 py-3.5 text-right font-mono text-[13px] text-on-surface">
                {job.p95Ms == null ? "—" : `${job.p95Ms.toFixed(1)} ms`}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
