
export type JobStatus =
  | "queued"
  | "running"
  | "completed"
  | "failed"
  | "canceled";

export type Job = {
  id: string;
  method: "GET" | "POST" | "PUT" | "PATCH" | "DELETE";
  target: string;
  status: JobStatus;
  createdLabel: string;
  p95Ms: number | null;
  durationSec?: number;
  rps?: number;
  host?: string;
};

export type ApiToken = {
  id: string;
  prefix: string;
  label: string;
  createdLabel: string;
  state: "active" | "revoked";
};

export const mockAgent = {
  connected: false,
  hostname: "mbp-alex.local",
};

export const mockUser = {
  email: "alex@acme-dev.io",
};

export const mockJobs: Job[] = [
  {
    id: "9482",
    method: "GET",
    target: "http://localhost:3000/api/orders",
    status: "completed",
    createdLabel: "2m ago",
    p95Ms: 42.8,
    durationSec: 30,
    rps: 250,
    host: "mbp-alex.local",
  },
  {
    id: "9481",
    method: "POST",
    target: "http://localhost:8080/graphql",
    status: "completed",
    createdLabel: "1h ago",
    p95Ms: 118.4,
    durationSec: 30,
    rps: 100,
    host: "mbp-alex.local",
  },
  {
    id: "9480",
    method: "GET",
    target: "http://localhost:5173/assets/bundle.js",
    status: "failed",
    createdLabel: "Yesterday",
    p95Ms: null,
  },
  {
    id: "9479",
    method: "GET",
    target: "http://127.0.0.1:4000/health",
    status: "running",
    createdLabel: "Just now",
    p95Ms: 8.2,
  },
  {
    id: "9478",
    method: "POST",
    target: "http://localhost:3000/api/checkout",
    status: "queued",
    createdLabel: "1m ago",
    p95Ms: null,
  },
  {
    id: "9477",
    method: "GET",
    target: "http://localhost:3000/api/users",
    status: "canceled",
    createdLabel: "2d ago",
    p95Ms: 64.1,
  },
];

export const mockTokens: ApiToken[] = [
  {
    id: "1",
    prefix: "pl_a8f3..",
    label: "MacBook Pro local",
    createdLabel: "Dec 1, 2026",
    state: "active",
  },
  {
    id: "2",
    prefix: "pl_91c0..",
    label: "Staging runner",
    createdLabel: "Nov 18, 2026",
    state: "active",
  },
  {
    id: "3",
    prefix: "pl_44be..",
    label: "Old laptop",
    createdLabel: "Oct 2, 2026",
    state: "revoked",
  },
];

export const mockJobResult = {
  job: mockJobs[0],
  summary: {
    requests: 12480,
    errors: 14,
    p50Ms: 18.4,
    p95Ms: 42.8,
    p99Ms: 89.2,
    avgTtfbMs: 16.1,
    avgDnsMs: 0.4,
    avgTlsMs: 0.0,
  },
  insights: [
    {
      title: "CPU-bound tail spike",
      tone: "error" as const,
      body: "The p95 jump at 18s aligns with host CPU reaching 84%. Check synchronous JSON serialization or a blocking handler on /api/orders.",
    },
    {
      title: "Connection reuse healthy",
      tone: "neutral" as const,
      body: "DNS and TTFB stayed flat across the run, which confirms keep-alive pooling worked for this target.",
    },
    {
      title: "Recommended next run",
      tone: "neutral" as const,
      body: "14 HTTP 503 responses appeared near the CPU peak. Re-run at 350 RPS for 60s to check for database pool exhaustion.",
    },
  ],
};
