"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";
import { Button } from "@/components/button";
import { authClient } from "@/lib/auth-client";

type Mode = "sign-in" | "sign-up";

export function LoginForm() {
  const router = useRouter();
  const [mode, setMode] = useState<Mode>("sign-in");
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [pending, setPending] = useState(false);

  async function onSubmit(event: React.FormEvent) {
    event.preventDefault();
    setError(null);
    setPending(true);

    try {
      if (mode === "sign-up") {
        const result = await authClient.signUp.email({
          name: name.trim() || email.split("@")[0],
          email,
          password,
          callbackURL: "/dashboard",
        });
        if (result.error) {
          setError(result.error.message ?? "Sign up failed");
          return;
        }
      } else {
        const result = await authClient.signIn.email({
          email,
          password,
          callbackURL: "/dashboard",
        });
        if (result.error) {
          setError(result.error.message ?? "Sign in failed");
          return;
        }
      }

      router.push("/dashboard");
      router.refresh();
    } catch (err) {
      setError(err instanceof Error ? err.message : "Something went wrong");
    } finally {
      setPending(false);
    }
  }

  async function onSocial(provider: "github" | "google") {
    setError(null);
    setPending(true);
    try {
      await authClient.signIn.social({
        provider,
        callbackURL: "/dashboard",
      });
    } catch (err) {
      setError(err instanceof Error ? err.message : "OAuth failed");
      setPending(false);
    }
  }

  return (
    <div className="w-full max-w-md rounded-[4px] border border-outline-variant bg-surface-lowest p-6 md:p-8">
      <div className="mb-6 flex gap-6 border-b border-outline-variant text-sm">
        <button
          type="button"
          onClick={() => {
            setMode("sign-in");
            setError(null);
          }}
          className={`pb-3 ${
            mode === "sign-in"
              ? "border-b-2 border-primary font-medium text-primary"
              : "text-secondary"
          }`}
        >
          Sign in
        </button>
        <button
          type="button"
          onClick={() => {
            setMode("sign-up");
            setError(null);
          }}
          className={`pb-3 ${
            mode === "sign-up"
              ? "border-b-2 border-primary font-medium text-primary"
              : "text-secondary"
          }`}
        >
          Sign up
        </button>
      </div>

      <h1 className="font-display text-[28px] font-semibold tracking-tight text-primary">
        {mode === "sign-in" ? "Sign in to PRIVALOCAL" : "Create your account"}
      </h1>
      <p className="mt-2 text-sm leading-6 text-secondary">
        Manage API tokens, inspect agent status, and run private load tests.
      </p>

      <form className="mt-8 space-y-4" onSubmit={onSubmit}>
        {mode === "sign-up" ? (
          <label className="block">
            <span className="mb-1.5 block text-sm text-on-surface">Name</span>
            <input
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              autoComplete="name"
              className="w-full rounded-[4px] border border-outline-variant bg-surface-lowest px-3 py-2.5 text-sm outline-none focus:border-primary"
            />
          </label>
        ) : null}

        <label className="block">
          <span className="mb-1.5 block text-sm text-on-surface">Email</span>
          <input
            type="email"
            required
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            autoComplete="email"
            className="w-full rounded-[4px] border border-outline-variant bg-surface-lowest px-3 py-2.5 text-sm outline-none focus:border-primary"
          />
        </label>

        <label className="block">
          <span className="mb-1.5 block text-sm text-on-surface">Password</span>
          <input
            type="password"
            required
            minLength={8}
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            autoComplete={
              mode === "sign-in" ? "current-password" : "new-password"
            }
            className="w-full rounded-[4px] border border-outline-variant bg-surface-lowest px-3 py-2.5 text-sm outline-none focus:border-primary"
          />
        </label>

        {error ? (
          <p className="text-sm text-error" role="alert">
            {error}
          </p>
        ) : null}

        <Button type="submit" className="mt-2 w-full py-2.5" disabled={pending}>
          {pending
            ? "Please wait…"
            : mode === "sign-in"
              ? "Sign in"
              : "Sign up"}
        </Button>
      </form>

      <div className="my-6 flex items-center gap-3 text-xs text-on-surface-variant">
        <div className="h-px flex-1 bg-outline-variant" />
        or
        <div className="h-px flex-1 bg-outline-variant" />
      </div>

      <div className="space-y-2">
        <Button
          type="button"
          variant="secondary"
          className="w-full py-2.5"
          disabled={pending}
          onClick={() => onSocial("github")}
        >
          Continue with GitHub
        </Button>
        <Button
          type="button"
          variant="secondary"
          className="w-full py-2.5"
          disabled={pending}
          onClick={() => onSocial("google")}
        >
          Continue with Google
        </Button>
      </div>
    </div>
  );
}
