import Link from "next/link";
import { Button } from "@/components/button";
import { Logo } from "@/components/logo";

export const metadata = {
  title: "Sign In",
};

export default function LoginPage() {
  return (
    <div className="dot-grid flex min-h-screen flex-col">
      <header className="flex items-center justify-between px-6 py-5">
        <Logo />
        <Link href="/" className="text-sm text-secondary hover:text-primary">
          Back to home
        </Link>
      </header>

      <main className="flex flex-1 items-center justify-center px-4 pb-16">
        <div className="w-full max-w-md rounded-[4px] border border-outline-variant bg-surface-lowest p-6 md:p-8">
          <div className="mb-6 flex gap-6 border-b border-outline-variant text-sm">
            <span className="border-b-2 border-primary pb-3 font-medium text-primary">
              Sign in
            </span>
            <span className="pb-3 text-secondary">Sign up</span>
          </div>

          <h1 className="font-display text-[28px] font-semibold tracking-tight text-primary">
            Sign in to PRIVALOCAL
          </h1>
          <p className="mt-2 text-sm leading-6 text-secondary">
            Manage API tokens, inspect agent status, and run private load tests.
          </p>

          <form className="mt-8 space-y-4">
            <label className="block">
              <span className="mb-1.5 block text-sm text-on-surface">Email</span>
              <input
                type="email"
                defaultValue="alex@acme-dev.io"
                className="w-full rounded-[4px] border border-outline-variant bg-surface-lowest px-3 py-2.5 text-sm outline-none focus:border-primary"
              />
            </label>
            <label className="block">
              <div className="mb-1.5 flex items-center justify-between">
                <span className="text-sm text-on-surface">Password</span>
                <span className="text-xs text-secondary">Forgot password?</span>
              </div>
              <input
                type="password"
                defaultValue="passwordpassword"
                className="w-full rounded-[4px] border border-outline-variant bg-surface-lowest px-3 py-2.5 text-sm outline-none focus:border-primary"
              />
            </label>
            <Button href="/dashboard" className="mt-2 w-full py-2.5">
              Sign in
            </Button>
          </form>

          <div className="my-6 flex items-center gap-3 text-xs text-on-surface-variant">
            <div className="h-px flex-1 bg-outline-variant" />
            or
            <div className="h-px flex-1 bg-outline-variant" />
          </div>

          <Button variant="secondary" className="w-full py-2.5" type="button">
            Continue with GitHub
          </Button>
        </div>
      </main>
    </div>
  );
}
