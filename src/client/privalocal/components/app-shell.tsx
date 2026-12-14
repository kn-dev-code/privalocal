"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import type { ReactNode } from "react";
import { AgentStatus } from "@/components/status-badge";
import { Logo } from "@/components/logo";

const nav = [
  { href: "/dashboard", label: "Dashboard", icon: GridIcon },
  { href: "/tests/new", label: "Run Test", icon: PlayIcon },
  { href: "/history", label: "History", icon: HistoryIcon },
  { href: "/profile", label: "Profile", icon: KeyIcon },
];

export function AppShell({
  children,
  agentConnected = false,
  hostname,
}: {
  children: ReactNode;
  agentConnected?: boolean;
  hostname?: string;
}) {
  const pathname = usePathname();

  return (
    <div className="dot-grid min-h-screen">
      <div className="mx-auto flex min-h-screen max-w-[1280px] gap-0 p-4 md:p-6">
        <aside className="hidden w-[220px] shrink-0 flex-col border border-outline-variant bg-surface-lowest md:flex">
          <div className="border-b border-outline-variant px-4 py-4">
            <Logo href="/dashboard" />
          </div>
          <nav className="flex flex-1 flex-col gap-1 p-3">
            {nav.map((item) => {
              const active =
                pathname === item.href ||
                (item.href !== "/dashboard" && pathname.startsWith(item.href));
              const Icon = item.icon;
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={`flex items-center gap-2.5 rounded-[4px] px-3 py-2 text-sm transition-colors duration-100 ${
                    active
                      ? "bg-secondary-container font-medium text-primary"
                      : "text-secondary hover:bg-surface-low hover:text-primary"
                  }`}
                >
                  <Icon />
                  {item.label}
                </Link>
              );
            })}
          </nav>
          <div className="border-t border-outline-variant px-4 py-4">
            <AgentStatus connected={agentConnected} hostname={hostname} />
          </div>
        </aside>

        <div className="flex min-w-0 flex-1 flex-col border border-l-0 border-outline-variant bg-surface-lowest md:border-l-0">
          <div className="flex items-center justify-between border-b border-outline-variant px-4 py-3 md:hidden">
            <Logo href="/dashboard" />
            <AgentStatus connected={agentConnected} hostname={hostname} />
          </div>
          <div className="flex gap-2 overflow-x-auto border-b border-outline-variant px-3 py-2 md:hidden">
            {nav.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="rounded-[4px] bg-surface-low px-3 py-1.5 text-xs text-secondary whitespace-nowrap"
              >
                {item.label}
              </Link>
            ))}
          </div>
          <main className="flex-1 px-5 py-6 md:px-8 md:py-8">{children}</main>
        </div>
      </div>
    </div>
  );
}

function GridIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden>
      <rect
        x="2"
        y="2"
        width="5"
        height="5"
        stroke="currentColor"
        strokeWidth="1.4"
      />
      <rect
        x="9"
        y="2"
        width="5"
        height="5"
        stroke="currentColor"
        strokeWidth="1.4"
      />
      <rect
        x="2"
        y="9"
        width="5"
        height="5"
        stroke="currentColor"
        strokeWidth="1.4"
      />
      <rect
        x="9"
        y="9"
        width="5"
        height="5"
        stroke="currentColor"
        strokeWidth="1.4"
      />
    </svg>
  );
}

function PlayIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden>
      <path
        d="M5 3.5v9l8-4.5-8-4.5Z"
        stroke="currentColor"
        strokeWidth="1.4"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function HistoryIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden>
      <path
        d="M8 3.5a4.5 4.5 0 1 1-4.2 3"
        stroke="currentColor"
        strokeWidth="1.4"
        strokeLinecap="round"
      />
      <path
        d="M8 5.5V8l1.8 1.2"
        stroke="currentColor"
        strokeWidth="1.4"
        strokeLinecap="round"
      />
      <path
        d="M2.5 4.5v2.5H5"
        stroke="currentColor"
        strokeWidth="1.4"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function KeyIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden>
      <circle cx="6" cy="8" r="2.5" stroke="currentColor" strokeWidth="1.4" />
      <path
        d="M8.2 8H14v2M12 8v2"
        stroke="currentColor"
        strokeWidth="1.4"
        strokeLinecap="round"
      />
    </svg>
  );
}
