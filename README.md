# Jomppa — Next.js export

Working Next.js 15 (App Router) scaffold of the Jomppa app, generated as a clean handoff target from the TanStack Start prototype in this repo.

## What's wired

- Next 15 + React 19 + Tailwind v4 (tokens ported verbatim from `src/styles.css`)
- `@supabase/ssr` cookie-based auth (`lib/supabase/{client,server,admin}.ts`)
- `middleware.ts` — session refresh + protected route gates (`/app`, `/agent`, `/admin`) + admin role check via `has_role` RPC
- `/`, `/login`, `/signup`, `/auth/callback` (real Supabase Auth, no mock)
- Role shells: `/app`, `/agent`, `/admin` with their layouts + index pages
- `/admin/kyc-review` placeholder
- `lib/database.types.ts` — copied verbatim from the Supabase project

## Run locally

```bash
cd nextjs-export
cp .env.example .env.local         # fill in SERVICE_ROLE_KEY from Lovable Cloud
pnpm install                       # or bun / npm
pnpm dev
```

## Backend

Talks to the **same Supabase project** as the TanStack app — no data migration needed. All schemas, RLS policies, views (`public_pricing`, `available_orders`), and the `has_role()` SECURITY DEFINER function carry over unchanged.

## Port checklist (~50 routes)

Order of work, biggest payoff first:

- [ ] Copy `src/components/ui/**` → `components/ui/**` (verbatim — shadcn)
- [ ] Copy `src/components/jomppa/**` → `components/jomppa/**` (apply nav swap from migration guide §9)
- [ ] Copy `src/lib/mock*.ts` → `lib/mock*.ts` (verbatim — works as-is)
- [ ] Port `src/routes/app.*.tsx` (16 files) → `app/app/**/page.tsx`
- [ ] Port `src/routes/agent.*.tsx` (10 files) → `app/agent/**/page.tsx`
- [ ] Port `src/routes/admin.*.tsx` (12 files) → `app/admin/**/page.tsx`
- [ ] Port remaining top-level routes (`onboarding`, `country`, `verify`, `welcome`, `splash`, `diaspora-setup`, `whatsapp-flow`, `client-verify`, `forgot-password`, `signup-agent`)
- [ ] Replace `mockAuth.ts` consumers with real Supabase Auth calls
- [ ] Convert `src/lib/orders.functions.ts` → `app/actions/orders.ts` server actions
- [ ] Wire payment webhooks under `app/api/public/webhooks/*`
- [ ] Create Supabase storage buckets: `kyc-evidence`, `proof-photos`, `payout-receipts`

Each leaf is a mechanical port — same JSX, same Tailwind classes, only the imports change. See `docs/nextjs-migration-guide.md §7` for the global swap table.

## References

- `../docs/prd-gap-analysis.md` — what's built vs missing vs partial
- `../docs/nextjs-migration-guide.md` — every mapping rule, env-var swap, gotcha