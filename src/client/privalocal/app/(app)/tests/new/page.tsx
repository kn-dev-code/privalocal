"use client";

import Link from "next/link";
import { useState } from "react";
import { Button } from "@/components/button";
import { mockAgent } from "@/lib/mock-data";

export default function RunTestPage() {
  const [mode, setMode] = useState<"rps" | "concurrency">("rps");
  const agentConnected = mockAgent.connected;

  return (
    <div className="mx-auto max-w-5xl">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
        <div>
          <h1 className="font-display text-[28px] font-semibold tracking-tight text-primary">
            Run Test
          </h1>
          <p className="mt-1 text-sm text-secondary">
            Configure an HTTP load test for your connected local agent.
          </p>
        </div>
        <span className="rounded-[4px] border border-outline-variant px-2.5 py-1.5 text-xs text-secondary">
          Preview: {agentConnected ? "Agent Connected" : "Agent Disconnected"}
        </span>
      </div>

      <section className="mt-8 rounded-[4px] border border-outline-variant bg-surface-lowest p-5">
        <div className="grid gap-4 md:grid-cols-[140px_1fr]">
          <label className="block">
            <span className="mb-1.5 block text-sm text-on-surface">Method</span>
            <select
              defaultValue="GET"
              className="w-full rounded-[4px] border border-outline-variant bg-surface-lowest px-3 py-2.5 text-sm"
            >
              <option>GET</option>
              <option>POST</option>
              <option>PUT</option>
              <option>PATCH</option>
              <option>DELETE</option>
            </select>
          </label>
          <label className="block">
            <span className="mb-1.5 block text-sm text-on-surface">
              Target URL
            </span>
            <input
              defaultValue="http://localhost:3000/api/orders"
              className="w-full rounded-[4px] border border-outline-variant bg-surface-lowest px-3 py-2.5 font-mono text-sm"
            />
          </label>
        </div>

        <div className="mt-4 grid gap-4 md:grid-cols-3">
          <label className="block">
            <span className="mb-1.5 block text-sm text-on-surface">
              Duration
            </span>
            <select
              defaultValue="30"
              className="w-full rounded-[4px] border border-outline-variant bg-surface-lowest px-3 py-2.5 text-sm"
            >
              <option value="15">15 seconds</option>
              <option value="30">30 seconds</option>
              <option value="60">60 seconds</option>
            </select>
          </label>

          <div>
            <span className="mb-1.5 block text-sm text-on-surface">
              Load mode
            </span>
            <div className="flex overflow-hidden rounded-[4px] border border-outline-variant">
              <button
                type="button"
                onClick={() => setMode("rps")}
                className={`flex-1 px-3 py-2.5 text-sm ${
                  mode === "rps"
                    ? "bg-primary text-on-primary"
                    : "bg-surface-lowest text-secondary"
                }`}
              >
                RPS
              </button>
              <button
                type="button"
                onClick={() => setMode("concurrency")}
                className={`flex-1 border-l border-outline-variant px-3 py-2.5 text-sm ${
                  mode === "concurrency"
                    ? "bg-primary text-on-primary"
                    : "bg-surface-lowest text-secondary"
                }`}
              >
                Concurrency
              </button>
            </div>
          </div>

          <label className="block">
            <span className="mb-1.5 block text-sm text-on-surface">
              {mode === "rps" ? "Target RPS" : "Concurrency"}
            </span>
            <input
              type="number"
              defaultValue={mode === "rps" ? 250 : 20}
              className="tabular w-full rounded-[4px] border border-outline-variant bg-surface-lowest px-3 py-2.5 text-sm"
            />
          </label>
        </div>

        <div className="mt-6 flex flex-col gap-3 border-t border-outline-variant pt-4 sm:flex-row sm:items-center sm:justify-between">
          <p className="text-sm text-secondary">
            Persistent agent session — metrics stream live over WebSocket.
          </p>
          <Button
            href={agentConnected ? "/tests/9482" : undefined}
            disabled={!agentConnected}
          >
            ▶ Run Test
          </Button>
        </div>
        {!agentConnected ? (
          <p className="mt-3 text-sm text-accent">
            Agent disconnected. Connect with{" "}
            <code className="font-mono text-xs">
              privalocal connect --allow localhost:3000
            </code>{" "}
            first, or open the{" "}
            <Link href="/dashboard" className="underline">
              dashboard
            </Link>
            .
          </p>
        ) : null}
      </section>

      <section className="mt-6 rounded-[4px] border border-outline-variant bg-surface-lowest p-5">
        <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex items-center gap-2 text-sm font-medium text-primary">
            <span className="size-2 rounded-full bg-signal" aria-hidden />
            Streaming live metrics 18s / 30s
          </div>
          <Link
            href="/tests/9482"
            className="text-sm text-accent hover:text-signal"
          >
            Open completed report →
          </Link>
        </div>

        <div className="mt-6 grid grid-cols-2 gap-6 md:grid-cols-4">
          {(
            [
              { label: "Requests", value: "7,420" },
              { label: "Errors", value: "4" },
              { label: "Live p95", value: "41.2 ms", accent: true },
              { label: "Host CPU / RAM", value: "62% / 4.1G" },
            ] as const
          ).map((metric) => (
            <div key={metric.label}>
              <p className="text-xs text-on-surface-variant">{metric.label}</p>
              <p
                className={`tabular mt-1 text-2xl font-semibold ${
                  "accent" in metric && metric.accent
                    ? "text-accent"
                    : "text-primary"
                }`}
              >
                {metric.value}
              </p>
            </div>
          ))}
        </div>

        <div className="mt-8">
          <div className="mb-2 flex items-center justify-between text-xs text-on-surface-variant">
            <span>Live p95 latency sparkline (ms)</span>
            <span className="font-mono">0s – 18s</span>
          </div>
          <svg
            viewBox="0 0 640 120"
            className="h-28 w-full"
            role="img"
            aria-label="Latency sparkline"
          >
            <line
              x1="0"
              y1="30"
              x2="640"
              y2="30"
              stroke="#D0D4D9"
              strokeDasharray="4 4"
            />
            <line
              x1="0"
              y1="70"
              x2="640"
              y2="70"
              stroke="#D0D4D9"
              strokeDasharray="4 4"
            />
            <polyline
              fill="none"
              stroke="#EA580C"
              strokeWidth="2"
              points="0,78 40,74 80,70 120,68 160,65 200,62 240,60 280,58 320,55 360,52 400,48 440,45 480,42 520,40 560,38 600,36 640,34"
            />
          </svg>
        </div>
      </section>
    </div>
  );
}
