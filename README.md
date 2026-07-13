# Toto CRM Frontend

Institutional CRM platform built with Next.js and shadcn/ui.

## Stack

- Next.js (App Router)
- React + TypeScript
- Tailwind CSS
- shadcn/ui (`dashboard-01` block)
- Geist font (same as shadcn template)
- Lucide Icons
- Recharts
- TanStack Table

## Getting started

```bash
pnpm install
pnpm dev
```

Open [http://localhost:3000](http://localhost:3000) — it redirects to `/dashboard`.

## Routes

- `/dashboard` — main dashboard (shadcn dashboard-01)
- `/contacts` — contacts list (placeholder)
- `/organizations` — organizations (placeholder)
- `/opportunities` — pipeline (placeholder)

## Adding shadcn components

```bash
npx shadcn@latest add button
```

Components are added to `components/ui/`.
