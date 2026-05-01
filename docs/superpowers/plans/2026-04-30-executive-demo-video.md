# Executive Demo Video Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Build a Remotion-based 54-second Executive Demo video for Data Analyst Reporter.

**Architecture:** Add a self-contained Remotion composition under `src/remotion` that renders animated dashboard-inspired scenes using React and inline style objects. Keep it independent from the live app runtime so the video can render consistently from static data and brand assets.

**Tech Stack:** React, TypeScript, Remotion, existing SVG brand assets, pnpm scripts.

---

## File Structure

- `src/remotion/index.ts`: Remotion bundle entrypoint registering the root component.
- `src/remotion/Root.tsx`: Composition declaration for the Executive Demo video.
- `src/remotion/ExecutiveDemoVideo.tsx`: Scene sequencing, animation helpers, and visual components for the video.
- `package.json`: Add Remotion dependencies and scripts for studio, still render, and video render.
- `public/brand/*.svg`: Static copies of existing app brand SVGs for Remotion `staticFile()` usage.

## Tasks

### Task 1: Add Remotion package wiring

**Files:**
- Modify: `package.json`

- [ ] Add `remotion` and `@remotion/cli`.
- [ ] Add scripts:
  - `video:studio`: `remotion studio src/remotion/index.ts`
  - `video:still`: `remotion still src/remotion/index.ts ExecutiveDemo --scale=0.25 --frame=120`
  - `video:render`: `remotion render src/remotion/index.ts ExecutiveDemo dist/executive-demo.mp4`

### Task 2: Add static brand assets for video rendering

**Files:**
- Create: `public/brand/app-icon.svg`
- Create: `public/brand/data-analyst-reporter-logo.svg`
- Create: `public/brand/data-analyst-reporter-mark.svg`
- Create: `public/brand/icon-sales.svg`
- Create: `public/brand/icon-expenses.svg`
- Create: `public/brand/icon-insights.svg`
- Create: `public/brand/icon-inventory.svg`

- [ ] Copy the existing brand SVGs from `src/assets/brand` into `public/brand`.

### Task 3: Create the Remotion root

**Files:**
- Create: `src/remotion/index.ts`
- Create: `src/remotion/Root.tsx`

- [ ] Register the Remotion root with `registerRoot(RemotionRoot)`.
- [ ] Define a 1920x1080, 30fps, 1620-frame composition with id `ExecutiveDemo`.

### Task 4: Build the Executive Demo composition

**Files:**
- Create: `src/remotion/ExecutiveDemoVideo.tsx`

- [ ] Implement a 54-second composition with five scenes matching the approved storyboard.
- [ ] Drive all motion with `useCurrentFrame()`, `useVideoConfig()`, `interpolate()`, and `Easing.bezier()`.
- [ ] Render dashboard-inspired KPI cards, charts, recommendation rows, workflow steps, and final logo lockup with deterministic local values.

### Task 5: Verify

**Files:**
- Read/execute only

- [ ] Run `pnpm install` after package changes if Remotion is not installed.
- [ ] Run `npm run build`.
- [ ] Run `pnpm video:still` to verify a representative video frame renders.
- [ ] Run `pnpm video:render` if the still render succeeds and rendering time is acceptable.

## Self-Review

- The plan covers the approved five-scene Executive Demo storyboard.
- No placeholder feature areas remain.
- The Remotion composition id, duration, dimensions, scripts, and file paths are consistent across tasks.
