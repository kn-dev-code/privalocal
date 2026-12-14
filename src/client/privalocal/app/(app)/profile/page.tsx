"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";
import { Button } from "@/components/button";
import { authClient } from "@/lib/auth-client";
import { mockTokens } from "@/lib/mock-data";

export default function ProfilePage() {
  const router = useRouter();
  const { data: session, isPending } = authClient.useSession();
  const [showModal, setShowModal] = useState(false);
  const [revealed, setRevealed] = useState(
    "pl_a8f3c91e0d2b4f67a1c8e9d0b3f4a5c6",
  );
  const [signingOut, setSigningOut] = useState(false);

  async function onSignOut() {
    setSigningOut(true);
    await authClient.signOut();
    router.push("/login");
    router.refresh();
  }

  return (
    <div className="mx-auto max-w-5xl">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
        <div>
          <h1 className="font-display text-[28px] font-semibold tracking-tight text-primary">
            Profile & API tokens
          </h1>
          <p className="mt-1 text-sm text-secondary">
            Manage credentials used by your local PRIVALOCAL CLI agent.
          </p>
        </div>
        <div className="flex flex-wrap gap-2">
          <Button
            variant="secondary"
            onClick={onSignOut}
            disabled={signingOut}
          >
            {signingOut ? "Signing out…" : "Sign out"}
          </Button>
          <Button
            onClick={() => {
              setRevealed(
                `pl_${crypto.randomUUID().replaceAll("-", "").slice(0, 32)}`,
              );
              setShowModal(true);
            }}
          >
            Create token
          </Button>
        </div>
      </div>

      <div className="mt-8 border-b border-outline-variant pb-6">
        <p className="text-xs text-on-surface-variant">Account email</p>
        <p className="mt-1 font-mono text-sm text-on-surface">
          {isPending
            ? "Loading…"
            : (session?.user.email ?? "Not signed in")}
        </p>
        {session?.user.name ? (
          <>
            <p className="mt-4 text-xs text-on-surface-variant">Name</p>
            <p className="mt-1 text-sm text-on-surface">{session.user.name}</p>
          </>
        ) : null}
      </div>

      <div className="mt-2 overflow-x-auto">
        <table className="w-full min-w-[720px] border-collapse text-left">
          <thead>
            <tr className="border-b border-outline-variant text-xs font-medium text-on-surface-variant">
              <th className="py-3 font-medium">Prefix</th>
              <th className="px-3 py-3 font-medium">Label</th>
              <th className="px-3 py-3 font-medium">Created</th>
              <th className="px-3 py-3 font-medium">State</th>
              <th className="py-3 text-right font-medium">Action</th>
            </tr>
          </thead>
          <tbody>
            {mockTokens.map((token) => (
              <tr
                key={token.id}
                className="border-b border-outline-variant/80 last:border-b-0"
              >
                <td className="py-3.5 font-mono text-[13px]">{token.prefix}</td>
                <td className="px-3 py-3.5 text-sm">{token.label}</td>
                <td className="px-3 py-3.5 text-sm text-on-surface-variant">
                  {token.createdLabel}
                </td>
                <td className="px-3 py-3.5">
                  <span
                    className={`inline-flex rounded-[4px] px-2 py-0.5 text-[11px] font-semibold ${
                      token.state === "active"
                        ? "bg-success-container text-on-success-container"
                        : "bg-secondary-container text-secondary"
                    }`}
                  >
                    {token.state === "active" ? "Active" : "Revoked"}
                  </span>
                </td>
                <td className="py-3.5 text-right">
                  {token.state === "active" ? (
                    <Button variant="danger" className="px-3 py-1.5 text-xs">
                      Revoke
                    </Button>
                  ) : (
                    <span className="text-on-surface-variant">—</span>
                  )}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {showModal ? (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-primary/40 p-4">
          <div className="w-full max-w-lg rounded-[4px] border border-outline-variant bg-surface-lowest p-6 shadow-xl">
            <h2 className="font-display text-xl font-semibold text-primary">
              Copy your token
            </h2>
            <p className="mt-2 text-sm leading-6 text-secondary">
              This value is shown once. Store it with{" "}
              <code className="font-mono text-xs">privalocal login</code> or{" "}
              <code className="font-mono text-xs">PRIVALOCAL_TOKEN</code>.
            </p>
            <div className="mt-4 break-all rounded-[4px] border border-outline-variant bg-surface-low px-3 py-3 font-mono text-[13px]">
              {revealed}
            </div>
            <div className="mt-5 flex justify-end gap-2">
              <Button
                variant="secondary"
                onClick={async () => {
                  await navigator.clipboard.writeText(revealed);
                }}
              >
                Copy token
              </Button>
              <Button onClick={() => setShowModal(false)}>Done</Button>
            </div>
          </div>
        </div>
      ) : null}
    </div>
  );
}
