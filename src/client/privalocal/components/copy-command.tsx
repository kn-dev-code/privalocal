"use client";

import { useState } from "react";

export function CopyCommand({ command }: { command: string }) {
  const [copied, setCopied] = useState(false);

  async function onCopy() {
    try {
      await navigator.clipboard.writeText(command);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1200);
    } catch {
      setCopied(false);
    }
  }

  return (
    <div className="flex items-center justify-between gap-3 border-b border-white/10 px-3 py-2.5 last:border-b-0">
      <code className="font-mono text-[13px] text-inverse-on-surface">
        {command}
      </code>
      <button
        type="button"
        onClick={onCopy}
        className="shrink-0 text-xs text-signal hover:text-white"
        aria-label={`Copy ${command}`}
      >
        {copied ? "Copied" : "Copy"}
      </button>
    </div>
  );
}

export function TerminalBlock({
  title = "terminal — bash",
  subtitle,
  lines,
}: {
  title?: string;
  subtitle?: string;
  lines: string[];
}) {
  return (
    <div className="overflow-hidden rounded-[4px] border border-outline-variant bg-primary-container text-inverse-on-surface">
      <div className="flex items-center justify-between border-b border-white/10 px-3 py-2 text-xs">
        <span className="text-secondary-container/80">{title}</span>
        {subtitle ? (
          <span className="font-mono text-signal">{subtitle}</span>
        ) : null}
      </div>
      <pre className="overflow-x-auto p-4 font-mono text-[13px] leading-6 whitespace-pre-wrap">
        {lines.join("\n")}
      </pre>
    </div>
  );
}
