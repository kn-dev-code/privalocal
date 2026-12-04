---
name: "PRIVALOCAL Precision Telemetry"
description: "Light-mode industrial developer tool design system pairing deep slate ink, signal orange accents, and crisp 4px structural geometry."
---

## Overview

PRIVALOCAL is a focused developer tool for running HTTP latency and load tests against private or local URLs via an outbound WebSocket CLI agent, followed by AI-written performance insights. The visual language is **Precision Telemetry Minimalism**: calm, open light-mode surfaces with subtle dot-grid technical atmosphere, deep slate ink typography, crisp 1px structural rules, and a single sharp Signal Orange accent reserved for primary actions and key telemetry highlights.

- **Target Audience:** Backend, platform, and full-stack engineers testing `localhost`, staging, or internal VPC endpoints without exposing ports.
- **Anti-Patterns (Do Not Use):** No purple-to-indigo gradients, no dark-mode-by-default slabs, no heavy drop shadows or neon glows, no rounded-full pill spam, no emoji, and no unrequested dashboard widgets.

## Colors

The palette anchors on a crisp cool-white canvas (`#F7F9FB`) and deep slate ink (`#0F172A`) for high-legibility technical reading, paired with **Signal Orange** (`#C2410C` for accessible text/button fills, `#EA580C` for decorative rules and chart strokes). Status colors (`success`, `warning`, `error`) are strictly semantic—used only for agent connection state, HTTP error rates, and job status indicators.

```yaml
colors:
  accent: "#C2410C"
  on-accent: "#FFFFFF"
  signal-orange: "#EA580C"
  signal-orange-soft: "#FFF7ED"
  success: "#15803D"
  on-success: "#FFFFFF"
  success-container: "#DCFCE7"
  on-success-container: "#14532D"
  warning: "#B45309"
  on-warning: "#FFFFFF"
  warning-container: "#FEF3C7"
  on-warning-container: "#78350F"
  error: "#BA1A1A"
  on-error: "#FFFFFF"
  error-container: "#FFDAD6"
  on-error-container: "#93000A"
  light:
    primary: "#0F172A"
    on-primary: "#FFFFFF"
    primary-container: "#1E293B"
    on-primary-container: "#E2E8F0"
    secondary: "#475569"
    on-secondary: "#FFFFFF"
    secondary-container: "#E2E8F0"
    on-secondary-container: "#1E293B"
    background: "#F7F9FB"
    on-background: "#191C1E"
    surface: "#F7F9FB"
    surface-container-lowest: "#FFFFFF"
    surface-container-low: "#F2F4F6"
    surface-container: "#ECEEF0"
    surface-container-high: "#E6E8EA"
    surface-container-highest: "#E0E3E5"
    on-surface: "#191C1E"
    on-surface-variant: "#45464D"
    outline: "#76777D"
    outline-variant: "#D0D4D9"
    inverse-surface: "#0F172A"
    inverse-on-surface: "#F8FAFC"
```

## Typography

**Space Grotesk** carries brand and marketing display headlines with geometric authority. **Geist** handles all application UI, navigation, forms, and AI insight prose. **Space Mono** renders CLI commands, API token prefixes, URLs, and tabular latency/CPU figures (`tabular-nums`).

```yaml
typography:
  display-lg:
    fontFamily: "Space Grotesk"
    fontSize: 56px
    fontWeight: 700
    lineHeight: 60px
    letterSpacing: -1.2px
  display-lg-mobile:
    fontFamily: "Space Grotesk"
    fontSize: 32px
    fontWeight: 700
    lineHeight: 36px
    letterSpacing: -0.5px
  display-md:
    fontFamily: "Space Grotesk"
    fontSize: 40px
    fontWeight: 700
    lineHeight: 44px
    letterSpacing: -0.8px
  display-md-mobile:
    fontFamily: "Space Grotesk"
    fontSize: 28px
    fontWeight: 700
    lineHeight: 32px
    letterSpacing: -0.4px
  headline-lg:
    fontFamily: "Space Grotesk"
    fontSize: 28px
    fontWeight: 600
    lineHeight: 34px
    letterSpacing: -0.4px
  headline-md:
    fontFamily: "Space Grotesk"
    fontSize: 22px
    fontWeight: 600
    lineHeight: 28px
    letterSpacing: -0.2px
  title-lg:
    fontFamily: "Geist"
    fontSize: 18px
    fontWeight: 600
    lineHeight: 24px
    letterSpacing: -0.1px
  title-md:
    fontFamily: "Geist"
    fontSize: 15px
    fontWeight: 600
    lineHeight: 22px
    letterSpacing: 0px
  body-lg:
    fontFamily: "Geist"
    fontSize: 16px
    fontWeight: 400
    lineHeight: 24px
    letterSpacing: 0px
  body-md:
    fontFamily: "Geist"
    fontSize: 14px
    fontWeight: 400
    lineHeight: 21px
    letterSpacing: 0px
  body-sm:
    fontFamily: "Geist"
    fontSize: 12px
    fontWeight: 400
    lineHeight: 18px
    letterSpacing: 0px
  label-lg:
    fontFamily: "Geist"
    fontSize: 14px
    fontWeight: 500
    lineHeight: 20px
    letterSpacing: 0px
  label-md:
    fontFamily: "Geist"
    fontSize: 12px
    fontWeight: 500
    lineHeight: 16px
    letterSpacing: 0.2px
  label-sm:
    fontFamily: "Geist"
    fontSize: 11px
    fontWeight: 600
    lineHeight: 14px
    letterSpacing: 0.4px
  mono-md:
    fontFamily: "Space Mono"
    fontSize: 13px
    fontWeight: 400
    lineHeight: 20px
    letterSpacing: 0px
  mono-sm:
    fontFamily: "Space Mono"
    fontSize: 12px
    fontWeight: 400
    lineHeight: 18px
    letterSpacing: 0px
```

## Layout & Spacing

Desktop screens use a **220px left compact navigation rail** for authenticated app views, paired with a fluid main content area constrained to `max-w-5xl` (1024px) with generous whitespace. Marketing and Auth screens use a clean centered container without the app rail. Mobile screens (`390px`) collapse the rail into a compact top bar with a slide-over menu trigger and stack multi-column grids to single columns. All spacing follows a strict 4px/8px grid.

```yaml
spacing:
  gutter-xs: 4px
  gutter-sm: 8px
  gutter-md: 16px
  gutter-lg: 24px
  gutter-xl: 32px
  section: 64px
  page-margin: 32px
```

## Elevation & Depth

PRIVALOCAL relies on **tonal surface stepping and crisp 1px structural borders** (`outline-variant`) rather than drop shadows. Interactive containers (forms, job rows, API token tables, chart panels) sit on `surface-container-lowest` (`#FFFFFF`) over the `surface` (`#F7F9FB`) canvas. Open sections (metrics, AI insights, CLI instructions) sit directly on the canvas separated by hairline rules. Ambient shadow is reserved strictly for the one-time API token reveal modal.

## Shapes

Precision `4px` industrial corner radius across buttons, inputs, code blocks, status tags, and containers. Avoid `rounded-full` pill shapes except for tiny 8px status indicator dots.

```yaml
rounded:
  sm: 2px
  DEFAULT: 4px
  md: 6px
  lg: 8px
  full: 9999px
```

## Motion & Micro-interaction

Motion is crisp and mechanical—no bouncy springs or decorative loops. Interactive hover and border shifts land in `100ms`. Modal overlays enter in `180ms` with rapid deceleration.

```yaml
motion:
  state-change:
    duration: 100ms
    delay: 0ms
    timingFunction: ease-out
  surface-enter:
    duration: 180ms
    delay: 0ms
    timingFunction: cubic-bezier(0.2, 0, 0, 1)
  surface-exit:
    duration: 120ms
    delay: 0ms
    timingFunction: cubic-bezier(0.3, 0, 1, 1)
```

## Voice & Content Strategy

- **Tone:** Direct, calm, engineer-to-engineer. No marketing fluff, no exclamation marks, no buzzwords ("seamlessly", "reimagine", "supercharge").
- **Capitalisation:** Sentence case for headings, buttons, and labels. Uppercase monospace only for HTTP methods (`GET`, `POST`) and `PRIVALOCAL` brand mark.
- **Button Labels:** Specific verb + noun (`Run Test`, `Create token`, `Revoke`, `Copy token`, `Run again`).
- **Empty & Blocked States:** Always teach the exact CLI commands (`privalocal login`, `privalocal connect --allow localhost:3000`) rather than generic "No data" messages.
- **Numbers:** Always use `tabular-nums` for latencies (`42.8 ms`), percentiles (`p95`), request counts (`12,480`), error rates (`0.12%`), and timestamps.

## Components

Component implementations live as individual HTML sticker sheet files in
`components/`. Each file contains the canonical, styled HTML components with
`<!-- COMPONENT: name -->` comment markers. Read each file before use.

- **Alert** → `@components/alert.html` — `alert-info`
- **Button** → `@components/button.html` — `button-primary`, `button-icon`, `button-with-icon`
- **Input Field** → `@components/input-field.html` — `input-field-text`, `input-field-icon`
- **Modal** → `@components/modal.html` — `modal-standard`, `modal-alert`, `modal-drawer`
- **Table** → `@components/table.html` — `table-standard`, `table-interactive`, `table-selectable`
