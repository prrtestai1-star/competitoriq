# COMPETITORIQ — AI-Powered Competitor Intelligence Platform

> A full-stack portfolio project exploring multi-agent AI orchestration for e-commerce and marketplace research.

**Repository:** https://github.com/prrtestai1-star/competitoriq  
**Live application:** https://competitoriq-self.vercel.app  
**Status:** Active prototype / development project

## Overview

COMPETITORIQ is designed to help e-commerce sellers organise competitor research across product positioning, pricing, customer feedback and market opportunities. A customer submits a product research request; the application is designed to coordinate specialist research workflows and present consolidated findings in an interactive dashboard.

The project combines a Next.js application with an n8n orchestration layer and a Supabase data model. The orchestration and database services are configured outside this frontend repository; their current production status and individual integrations should be verified before relying on a live analysis.

## Problem

Marketplace sellers often need to review multiple listings, compare prices and features, interpret customer feedback and turn scattered information into a product strategy. COMPETITORIQ explores how AI-assisted workflows can bring these research activities into one repeatable experience.

## Product capabilities and design

- Customer research intake for product name, marketplace, category, target price, ASINs, description and contact email.
- Structured analysis result model covering executive assessment, product details, competitor comparisons, price positioning, market observations, customer voice, substitutes and recommendations.
- Dashboard-oriented visualisation of findings and analysis summaries.
- Agent-oriented architecture with a Chief Intelligence Agent and five planned specialist roles.
- Delivery status fields for email and Telegram reporting.

## Multi-agent architecture

The intended orchestration design uses a Chief Intelligence Agent to coordinate specialist research tasks:

| Agent | Intended focus |
|---|---|
| Chief Intelligence Agent | Task coordination, synthesis and final strategy |
| AG01 | Market research |
| AG02 | Pricing intelligence |
| AG03 | Customer voice and review themes |
| AG04 | Product intelligence |
| AG05 | Competitive strategy |

These are the intended role labels for the solution. Refer to the current n8n workflow prompts and execution records for exact implemented responsibilities and operational status.

## Technology stack

| Layer | Technologies |
|---|---|
| Frontend | Next.js, React, TypeScript |
| UI and charts | Tailwind CSS, component-based UI, Recharts, Lucide |
| Hosting | Vercel |
| Source control | GitHub |
| Workflow orchestration | n8n |
| Data layer | Supabase, PostgreSQL |
| AI / research integrations | Gemini; Claude fallback (verify); SerpAPI / Google Search and product-review APIs (verify active wiring) |
| Integration | REST APIs, HTTP requests, webhooks |

The repository package configuration confirms the Next.js, React, TypeScript and charting dependencies. n8n, Supabase and external research services are separately configured components and are not all contained in this repository.

## Application structure

- `app/` — Next.js App Router pages and API routes
- `components/ciq/` — analysis intake, application, dashboard and report UI
- `components/ui/` — reusable interface components
- `lib/types.ts` — typed analysis request, result, competitor, forecast and recommendation models
- `lib/demo-data.ts` — demonstration data used by the project
- `lib/export.ts` — export-related utilities

## Data model

The wider solution has been designed around analysis records and related outputs, including `analyses`, `agent_reports`, `competitors`, `evidence_sources`, `analysis_metrics`, `profiles`, `organizations` and `organization_members`. These tables belong to the separately managed Supabase project. Review the deployed schema and access policies for the current source of truth.

## Reliability principles

- Preserve completed agent outputs if another agent fails.
- Display partial findings rather than blocking the entire report.
- Associate each agent report with the correct parent analysis.
- Make status, confidence and evidence coverage visible where available.
- Avoid unnecessary repeat calls for agents that have already completed.

These are product and engineering goals; validate them against current workflow executions before describing them as fully production-ready.

## Run the frontend locally

Requirements: Node.js compatible with the installed Next.js version and pnpm.

```bash
git clone https://github.com/prrtestai1-star/competitoriq.git
cd competitoriq
pnpm install
pnpm dev
```

Open http://localhost:3000.

For a production build:

```bash
pnpm build
pnpm start
```

The frontend may require environment variables and access to separately deployed services for live analysis. Do not commit secrets. Configure local environment variables using the names documented in the deployment setup.

## Security

- Never commit API keys, Supabase service-role keys, webhook secrets or customer data.
- Keep privileged credentials server-side or in the hosting provider's secret manager.
- Apply least-privilege database policies and validate customer access to each analysis.
- Use sanitised sample data in screenshots and demonstrations.

## Project scope and transparency

This repository contains the Next.js frontend and typed analysis structures. The broader solution also uses separately configured n8n workflows and Supabase services. Treat this as a portfolio view of an evolving prototype, not proof that every planned agent, external API, live data feed or SaaS security feature is production-complete.

For a technical review, useful additions include sanitised dashboard screenshots, an architecture diagram, a sample analysis with cited evidence and a short demo walkthrough.

## Author contribution

This project represents hands-on work in full-stack AI application development, workflow orchestration design, API integration, structured data modelling and dashboard development. Describe individual implementation ownership accurately when discussing the project.

---

**Portfolio note:** Market research and pricing outputs are informational decision support, not guaranteed forecasts or investment advice.
