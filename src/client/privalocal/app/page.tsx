import Link from "next/link";
import { Button } from "@/components/button";
import { Logo } from "@/components/logo";
import { TerminalBlock } from "@/components/copy-command";

export default function LandingPage() {
  return (
    <div className="dot-grid min-h-screen">
      <header className="mx-auto flex max-w-6xl items-center justify-between px-6 py-5">
        <Logo />
        <div className="flex items-center gap-5 text-sm">
          <a href="#how-it-works" className="hidden text-secondary sm:inline">
            How it works
          </a>
          <Button href="/login" variant="ink" className="px-4">
            Sign in
          </Button>
        </div>
      </header>

      <main>
        <section className="mx-auto grid max-w-6xl gap-10 px-6 py-16 md:grid-cols-[1.1fr_0.9fr] md:items-center md:py-24">
          <div>
            <h1 className="font-display text-4xl leading-[1.05] font-bold tracking-[-0.04em] text-primary md:text-5xl lg:text-[56px] lg:leading-[60px]">
              Load test private apps without exposing them.
            </h1>
            <p className="mt-5 max-w-xl text-base leading-7 text-secondary md:text-lg">
              Run HTTP latency and load tests against localhost or internal URLs
              through a lightweight outbound CLI agent, with plain-English AI
              performance insights afterward.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Button href="/login" className="px-5 py-2.5">
                Get started →
              </Button>
              <Button
                href="#how-it-works"
                variant="secondary"
                className="px-5 py-2.5"
              >
                How it works
              </Button>
            </div>
          </div>

          <div className="rounded-[4px] border border-outline-variant bg-surface-lowest p-5">
            <div className="flex items-center justify-between gap-4 text-xs text-on-surface-variant">
              <span>local developer workstation</span>
              <span className="font-mono text-signal">port 443 WebSocket</span>
              <span>telemetry console</span>
            </div>
            <div className="mt-4 flex items-center gap-3">
              <div className="flex h-24 flex-1 items-center justify-center rounded-[4px] border border-outline-variant bg-surface-low font-mono text-xs text-secondary">
                localhost:3000
              </div>
              <div className="h-px w-8 bg-signal" aria-hidden />
              <div className="flex h-24 flex-1 flex-col justify-center gap-2 rounded-[4px] border border-outline-variant bg-primary p-3 text-inverse-on-surface">
                <div className="h-1.5 w-2/3 rounded-sm bg-signal" />
                <div className="h-1.5 w-1/2 rounded-sm bg-white/30" />
                <div className="h-1.5 w-3/4 rounded-sm bg-white/20" />
              </div>
            </div>
          </div>
        </section>

        <section className="mx-auto max-w-6xl px-6 py-16" id="how-it-works">
          <h2 className="font-display text-2xl font-semibold tracking-tight text-primary md:text-[28px]">
            Three steps from terminal to report
          </h2>
          <div className="mt-10 grid gap-8 md:grid-cols-3">
            {[
              {
                title: "Create an API token",
                body: "Sign in to the dashboard and generate a scoped agent token. Copy it once into your local environment.",
              },
              {
                title: "Connect the local agent",
                body: "Run privalocal connect --allow localhost:3000. The agent dials out over WebSocket.",
              },
              {
                title: "Run test & read insights",
                body: "Trigger load from the browser, watch live latency and CPU/RAM metrics, and review the AI performance report.",
              },
            ].map((step, index) => (
              <div
                key={step.title}
                className="border-t border-outline-variant pt-5"
              >
                <p className="font-mono text-xs text-signal">0{index + 1}</p>
                <h3 className="mt-3 text-base font-semibold text-primary">
                  {step.title}
                </h3>
                <p className="mt-2 text-sm leading-6 text-secondary">
                  {step.body}
                </p>
              </div>
            ))}
          </div>
        </section>

        <section className="mx-auto grid max-w-6xl gap-10 px-6 py-16 md:grid-cols-2 md:items-start">
          <div>
            <h2 className="font-display text-2xl font-semibold tracking-tight text-primary">
              How outbound port 443 works
            </h2>
            <p className="mt-4 text-sm leading-6 text-secondary md:text-base">
              Local services never need a public IP or inbound tunnel. The CLI
              agent initiates an outbound TLS WebSocket connection on port 443
              to stream timing and host resource telemetry back to your
              dashboard.
            </p>
          </div>
          <TerminalBlock
            subtitle="wss://relay.privalocal.dev:443"
            lines={[
              "$ privalocal login",
              "Authenticated as alex@acme-dev.io",
              "",
              "$ privalocal connect --allow localhost:3000",
              "Connected outbound on 443 (host: mbp-alex.local)",
              "Ready for test jobs targeting http://localhost:3000",
            ]}
          />
        </section>
      </main>

      <footer className="mx-auto flex max-w-6xl flex-col gap-3 border-t border-outline-variant px-6 py-8 text-sm text-secondary sm:flex-row sm:items-center sm:justify-between">
        <p>PRIVALOCAL — Private HTTP latency & load testing.</p>
        <div className="flex gap-4">
          <Link href="/login" className="hover:text-primary">
            Sign in
          </Link>
          <Link href="/dashboard" className="hover:text-primary">
            Dashboard
          </Link>
        </div>
      </footer>
    </div>
  );
}
