# Production Architecture Plan — Summary

Hosted multi-tenant SaaS for small retail/food businesses. Accepts CSV/PDF/image/Word, extracts structured data, classifies, normalizes, generates dashboard reports. Strict deterministic core + bounded AI agents.

## Locked Decisions

- **Stack**: Next.js 16 (App Router) + Neon Postgres + Vercel Blob + Inngest + Anthropic Claude. Deploy to Vercel.
- **Auth**: Clerk or NextAuth (TBD).
- **Document AI provider**: TBD (Textract / Azure Document Intelligence / Google Document AI).
- **Schema mapping**: own phase with human-in-loop wizard + per-tenant learned mappings cache.
- **PII v1**: avoid scope. Redact before LLM. No card data ingest. No SOC2/PCI v1. Required: encryption at rest, retention policy, delete workflow.
- **Code reuse**: lift `src/lib/analytics.ts` into shared package, run identical KPI functions server-side. Lift CSV parser/types from `src/features/upload`.

## Architecture Principles

- Reports, KPIs, permissions, schemas: deterministic, never AI-generated.
- AI used for: extraction, classification, schema mapping suggestions, narrative summaries, recommendations.
- Uploaded files immutable in object storage. Extracted records traceable to source document + field.
- Low-confidence extraction → review queue before affecting dashboards.
- Bounded agents with typed I/O contracts. Agents propose; orchestrator decides auto-approve / queue / fail.

## Taxonomy (v1)

`sales`, `expenses`, `inventory`, `products`, `customers`, `operations`, `unknown_needs_review`.

## Core Backend Objects

`Organization`, `User`, `Business`, `Upload`, `Document`, `ExtractionJob`, `ExtractedArtifact`, `CanonicalRecord`, `ReviewItem`, `ReportRun`, `ReportOutput`, `SchemaMapping` (learned, per-tenant), `AgentRun` (with `agentVersion`).

## Agents

- Document Extraction Agent — text/tables/fields from non-CSV.
- Classification Agent — category + business domain + date range + confidence.
- Schema Mapping Agent — messy headers → canonical fields; backed by learned mappings.
- Retail/Food Sales Analyst — revenue, items, margins, peak hours.
- Expense Analyst — grouping, anomaly detection, recurring costs.
- Inventory Analyst — low stock, slow movers, reorder risk.
- Report Writer Agent — narrative from deterministic metrics.

Each agent: numeric confidence threshold, retry policy, timeout, version tracked on `AgentRun`.

## Processing Flow

1. User uploads file → upload API validates type/size/tenant/security.
2. Store in Vercel Blob → create `Document` record.
3. Inngest extraction worker:
   - CSV/XLSX → direct table parse
   - PDF/Word/image → Document AI provider OCR
4. Metadata worker → file profile (type, domain, date range, currency, source clues, confidence).
5. Orchestrator → classification + worker routing.
6. Schema mapping → match canonical fields. Unknown headers → mapping wizard for user.
7. Specialist workers normalize into canonical records.
8. Low-confidence rows → review queue.
9. Approved records → deterministic analytics (`analytics.ts`).
10. Report generator → dashboard JSON + insights + citations + PDF payload.

## Report Output Shape

```ts
type ReportOutput = {
  businessId: string;
  period: "daily" | "weekly" | "monthly" | "yearly" | "custom";
  status: "draft" | "ready" | "needs_review" | "failed";
  kpis: Record<string, number>;
  charts: Array<{
    id: string;
    title: string;
    type: "line" | "bar" | "pie" | "table" | "metric-list";
    data: unknown;
  }>;
  insights: Array<{
    title: string;
    detail: string;
    severity: "positive" | "warning" | "neutral";
    evidenceDocumentIds: string[];
  }>;
  reviewWarnings: string[];
};
```

## Phases

1. **Backend Foundation** — Next.js API routes, auth (Clerk/NextAuth), Neon schema, Vercel Blob, upload API.
2. **Structured Uploads** — port CSV parser server-side, persist normalized records, add TanStack Query client.
3. **Document Extraction** — pick Document AI provider, Inngest workers, confidence scores.
4. **Schema Mapping** — mapping wizard UI, learned mappings table, fallback rules.
5. **Classification + Review** — classifier, review queue UI, `unknown_needs_review` triage.
6. **Agent Analysis** — specialist workers, confidence thresholds, retry, versioning.
7. **Dashboard API** — replace client-side report generation, shared `analytics.ts` server + client.
8. **Production Hardening** — audit trail, OpenTelemetry + Sentry, Stripe metering, tenant isolation tests, retention/delete jobs, export workflows.

## Open Items Before Phase 1

- Pick auth: Clerk vs NextAuth.
- Pick Document AI provider (cost + accuracy bake-off on `sample-data/`).
- Define cost targets: $/upload, $/report.
- Define latency SLA: CSV report p95, PDF/image extraction p95.
- Define plan tiers + metering events for Stripe.
- Define Remotion executive video fate (keep client / async render job / drop).
- Define agent confidence thresholds (numeric per agent).

## Test Plan

- Unit: CSV parser, schema mapping, taxonomy classifier, KPI calc, report JSON validation.
- Fixture: realistic retail/food uploads — CSV, PDF receipt, image receipt, Word doc.
- Integration: upload → report lifecycle.
- Review workflow: low-confidence extraction + user corrections.
- Tenant isolation: cross-business access blocked.
- Idempotency: retried extraction + report jobs.
- UI: onboarding, upload status, mapping wizard, review queue, dashboard, failed states.

## Files to Reuse

- `src/lib/analytics.ts` — pure KPI/insight functions → shared package.
- `src/features/upload/*` — parser + header validation → server-side ingestion.
- `SaleTransaction`, `ExpenseRecord`, `InventoryItem` types → canonical record schemas.
- `src/features/export` (React-PDF) — keep client OR move to async render worker.
- `sample-data/corner-market-april-2026/*` — fixture corpus for integration tests.
