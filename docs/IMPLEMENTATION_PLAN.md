# Data Analyst Reporter Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Build the first local MVP for a small-business data analyst reporter using dummy data.

**Architecture:** A Vite + React + TypeScript frontend loads local dummy datasets, computes analytics in pure TypeScript functions, and renders a dashboard/report interface. The insight agent is deterministic in v1 so the MVP works without external API keys.

**Tech Stack:** pnpm, Vite, React, TypeScript, Recharts, Lucide React, Vitest.

---

## File Structure

- `src/data/dummyBusinesses.ts`: realistic local sample data for cafe, grocery, and restaurant businesses.
- `src/lib/analytics.ts`: report filtering, KPI calculations, chart data, item performance, inventory risk, and generated insights.
- `src/lib/analytics.test.ts`: focused tests for analytics behavior.
- `src/App.tsx`: main product UI and report rendering.
- `src/App.css`: dashboard styling.
- `src/main.tsx`: React bootstrap.
- `docs/PRD.md`: product requirements.

## Tasks

- [x] Create the pnpm-based Vite project shell.
- [x] Add dummy business data.
- [x] Implement analytics/report functions.
- [x] Add analytics tests.
- [x] Build dashboard/report UI.
- [x] Install dependencies with pnpm.
- [x] Run tests and production build.
- [x] Start the development server.
