import Link from "next/link";
import { Button } from "@/components/button";
import { JobStatusBadge } from "@/components/status-badge";
import { mockJobResult } from "@/lib/mock-data";

export default async function JobResultPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const { job, summary, insights } = mockJobResult;

  const metrics = [
    ["Requests", summary.requests.toLocaleString()],
    ["Errors", String(summary.errors), "error"],
    ["p50", `${summary.p50Ms} ms`],
    ["p95", `${summary.p95Ms} ms`, "accent"],
    ["p99", `${summary.p99Ms} ms`],
    ["Avg TTFB", `${summary.avgTtfbMs} ms`],
    ["Avg DNS", `${summary.avgDnsMs} ms`],
    ["Avg TLS", `${summary.avgTlsMs.toFixed(1)} ms`],
  ] as const;

  return (
    <div className="mx-auto max-w-5xl">
      <Link href="/history" className="text-sm text-accent hover:text-signal">
        ← Back to history
      </Link>

      <div className="mt-4 flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
        <div>
          <div className="flex flex-wrap items-center gap-3">
            <h1 className="font-display text-xl font-semibold tracking-tight text-primary md:text-[28px]">
              {job.method} {job.target}
            </h1>
            <JobStatusBadge status={job.status} />
          </div>
          <p className="mt-2 text-sm text-secondary">
            Job #{id} · {job.durationSec}s at {job.rps} RPS · Host: {job.host} ·
            Completed {job.createdLabel}
          </p>
        </div>
        <Button href="/tests/new">↻ Run again</Button>
      </div>

      <div className="mt-8 grid grid-cols-2 gap-4 border-y border-outline-variant py-5 md:grid-cols-4 lg:grid-cols-8">
        {metrics.map(([label, value, tone]) => (
          <div key={label}>
            <p className="text-xs text-on-surface-variant">{label}</p>
            <p
              className={`tabular mt-1 text-lg font-semibold ${
                tone === "error"
                  ? "text-error"
                  : tone === "accent"
                    ? "text-accent"
                    : "text-primary"
              }`}
            >
              {value}
            </p>
          </div>
        ))}
      </div>

      <section className="mt-8 rounded-[4px] border border-outline-variant bg-surface-lowest p-5">
        <h2 className="text-sm font-semibold text-primary">
          Latency over time (ms)
        </h2>
        <svg
          viewBox="0 0 720 180"
          className="mt-4 h-44 w-full"
          role="img"
          aria-label="Latency chart"
        >
          <line
            x1="40"
            y1="20"
            x2="700"
            y2="20"
            stroke="#D0D4D9"
            strokeDasharray="4 4"
          />
          <line
            x1="40"
            y1="80"
            x2="700"
            y2="80"
            stroke="#D0D4D9"
            strokeDasharray="4 4"
          />
          <line x1="40" y1="140" x2="700" y2="140" stroke="#D0D4D9" />
          <polyline
            fill="none"
            stroke="#0F172A"
            strokeWidth="2"
            points="40,120 120,118 200,116 280,114 360,112 440,110 520,108 600,106 680,104"
          />
          <polyline
            fill="none"
            stroke="#EA580C"
            strokeWidth="2"
            points="40,100 120,98 200,95 280,90 360,70 440,30 520,85 600,88 680,86"
          />
          <line
            x1="440"
            y1="20"
            x2="440"
            y2="140"
            stroke="#BA1A1A"
            strokeDasharray="5 4"
          />
          <text x="450" y="36" fill="#BA1A1A" fontSize="11">
            18s: 89.2 ms
          </text>
        </svg>
      </section>

      <section className="mt-4 rounded-[4px] border border-outline-variant bg-surface-lowest p-5">
        <h2 className="text-sm font-semibold text-primary">
          Host CPU & RAM over time (%)
        </h2>
        <svg
          viewBox="0 0 720 160"
          className="mt-4 h-40 w-full"
          role="img"
          aria-label="Host metrics chart"
        >
          <line
            x1="40"
            y1="20"
            x2="700"
            y2="20"
            stroke="#D0D4D9"
            strokeDasharray="4 4"
          />
          <line
            x1="40"
            y1="80"
            x2="700"
            y2="80"
            stroke="#D0D4D9"
            strokeDasharray="4 4"
          />
          <line x1="40" y1="130" x2="700" y2="130" stroke="#D0D4D9" />
          <polyline
            fill="none"
            stroke="#0F172A"
            strokeWidth="2"
            points="40,110 120,100 200,95 280,70 360,35 440,28 520,75 600,90 680,95"
          />
          <polyline
            fill="none"
            stroke="#64748B"
            strokeWidth="2"
            strokeDasharray="5 4"
            points="40,105 120,104 200,103 280,102 360,101 440,100 520,99 600,98 680,97"
          />
          <text x="450" y="24" fill="#0F172A" fontSize="11">
            (peak 84%)
          </text>
        </svg>
      </section>

      <section className="mt-10">
        <h2 className="flex items-center gap-2 font-display text-xl font-semibold text-primary">
          <span aria-hidden>✦</span> AI Performance Insights
        </h2>
        <div className="mt-5 grid gap-4 md:grid-cols-3">
          {insights.map((insight) => (
            <article
              key={insight.title}
              className="rounded-[4px] border border-outline-variant bg-surface-lowest p-4"
            >
              <h3
                className={`text-sm font-semibold ${
                  insight.tone === "error" ? "text-error" : "text-primary"
                }`}
              >
                {insight.title}
              </h3>
              <p className="mt-2 text-sm leading-6 text-secondary">
                {insight.body}
              </p>
            </article>
          ))}
        </div>
      </section>
    </div>
  );
}
