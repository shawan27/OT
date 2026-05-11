# Workspace

## Overview

pnpm workspace monorepo using TypeScript. Contains the OT Project Manager — a full SaaS-style project management dashboard for hospital/OT infrastructure contractors.

## Stack

- **Monorepo tool**: pnpm workspaces
- **Node.js version**: 24
- **Package manager**: pnpm
- **TypeScript version**: 5.9
- **API framework**: Express 5 (api-server artifact — not used by OT Project Manager)
- **Database**: PostgreSQL + Drizzle ORM (not used by OT Project Manager — uses localStorage)
- **Validation**: Zod (`zod/v4`), `drizzle-zod`
- **API codegen**: Orval (from OpenAPI spec)
- **Build**: esbuild (CJS bundle) for api-server; Vite for React apps

## Artifacts

### OT Project Manager (`artifacts/ot-project-manager`)
- **Type**: react-vite
- **Preview path**: `/`
- **Persistence**: localStorage (no backend required)
- **Auth**: Demo login — `demo@otpm.in` / `demo123`

### Pages
- `/login` — Demo login
- `/dashboard` — Overview stats, recent projects, profit heatmap
- `/projects` — All projects table with search/filter, add/edit/delete
- `/projects/:id` — Project detail (Overview, Cost Items, Payments, Expenses, Profit Summary)
- `/projects/:id/quotation` — Doctor-facing printable quotation (hides actual costs)
- `/reports` — Cross-project financial report, projects ranked by profit
- `/settings` — Company name, GST, margin defaults (saved to localStorage)

### Key Features
- Full cost item management with live margin/profit calculations
- "Suggest Doctor Quote" modal — calculates optimal quote with risk buffer + GST
- Payment tracker with progress bar
- Expense tracker with overage warnings
- INR currency formatting (Indian numbering system)
- Status badges (Planning, In Progress, On Hold, Completed, Payment Pending)
- Profit color-coding (green ≥20%, yellow 10-19%, red <10%)
- Demo data: 4 pre-loaded projects with cost items, payments, expenses
- Responsive: dark navy sidebar on desktop, hamburger menu on mobile

### Files
- `src/lib/demo-data.ts` — Data types (Project, CostItem, Payment, Expense) + demo data
- `src/lib/storage.ts` — localStorage CRUD helpers + settings
- `src/lib/formatters.ts` — INR formatting, profit/status color helpers
- `src/components/layout/Sidebar.tsx` — Navigation sidebar (desktop + mobile)
- `src/components/layout/Layout.tsx` — Main layout wrapper
- `src/pages/` — All page components

## Key Commands

- `pnpm run typecheck` — full typecheck across all packages
- `pnpm run build` — typecheck + build all packages
- `pnpm --filter @workspace/api-spec run codegen` — regenerate API hooks and Zod schemas from OpenAPI spec
- `pnpm --filter @workspace/db run push` — push DB schema changes (dev only)
- `pnpm --filter @workspace/api-server run dev` — run API server locally

See the `pnpm-workspace` skill for workspace structure, TypeScript setup, and package details.
