# Jomppa — TanStack Start → Next.js 15 Migration Guide

**Target stack:** Next.js 15 (App Router) + React 19 + Tailwind v4 + `@supabase/ssr` on Vercel + Supabase.
**Audience:** Senior dev finishing the port in a custom IDE.
**Companion:** `nextjs-export/` contains a working scaffold (Phase 3). This doc is the rulebook for completing the leaf-by-leaf migration.

---

## 1. Why this target

| Choice | Rationale |
|---|---|
| **Next.js 15 App Router** | Mirrors TanStack file-routing; native server actions replace `createServerFn`; built-in metadata API replaces `head()`. |
| **`@supabase/ssr`** | Official cookie-based session pattern; no bearer-token attacher needed; works in middleware + server components + route handlers. |
| **Vercel** | Zero-config for Next.js; preview deploys per branch; supports the existing Supabase project unchanged. |
| **Tailwind v4** | Identical to current setup — `src/styles.css` ports verbatim to `app/globals.css`. |

Alternative: self-hosted Node. Add `output: 'standalone'` to `next.config.ts` and deploy the `.next/standalone` folder. No code changes needed.

---

## 2. File-by-file route mapping

TanStack uses **dot-separated flat files**; Next.js uses **folder + `page.tsx`**. Layout files are equivalent.

| TanStack | Next.js App Router | Notes |
|---|---|---|
| `src/routes/__root.tsx` | `app/layout.tsx` | Root HTML shell. Move `<HeadContent />` → Next metadata API. Move `<Scripts />` → handled automatically. Keep `ThemeProvider`, `Toaster`, `QueryClientProvider`. |
| `src/routes/index.tsx` | `app/page.tsx` | Landing. |
| `src/routes/login.tsx` | `app/login/page.tsx` | |
| `src/routes/signup.tsx` | `app/signup/page.tsx` | |
| `src/routes/signup-agent.tsx` | `app/signup-agent/page.tsx` | |
| `src/routes/forgot-password.tsx` | `app/forgot-password/page.tsx` | |
| `src/routes/verify.tsx` | `app/verify/page.tsx` | |
| `src/routes/welcome.tsx` | `app/welcome/page.tsx` | |
| `src/routes/splash.tsx` | `app/splash/page.tsx` | |
| `src/routes/onboarding.tsx` | `app/onboarding/page.tsx` | |
| `src/routes/country.tsx` | `app/country/page.tsx` | |
| `src/routes/diaspora-setup.tsx` | `app/diaspora-setup/page.tsx` | |
| `src/routes/whatsapp-flow.tsx` | `app/whatsapp-flow/page.tsx` | |
| `src/routes/client-verify.tsx` | `app/client-verify/page.tsx` | |
| `src/routes/components.tsx` | `app/components/page.tsx` | Dev-only style guide. |
| `src/routes/motion.tsx` / `routing.tsx` | drop or `app/_dev/*` | Dev playgrounds. |
| `src/routes/app.tsx` | `app/(client)/layout.tsx` | Client shell — tab nav + sidebar. |
| `src/routes/app.index.tsx` | `app/(client)/page.tsx` *(or `/app`)* | Decide: keep `/app` path → use `app/app/layout.tsx` + `app/app/page.tsx` instead of route group. Recommended: keep `/app/*` URLs unchanged. |
| `src/routes/app.book.tsx` | `app/app/book/page.tsx` | |
| `src/routes/app.book-errand.tsx` | `app/app/book-errand/page.tsx` | |
| `src/routes/app.book-courier.tsx` | `app/app/book-courier/page.tsx` | |
| `src/routes/app.orders.index.tsx` | `app/app/orders/page.tsx` | |
| `src/routes/app.orders.new.tsx` | `app/app/orders/new/page.tsx` | |
| `src/routes/app.orders.$orderId.tsx` | `app/app/orders/[orderId]/page.tsx` | `$param` → `[param]`. |
| `src/routes/app.orders.$orderId.chat.tsx` | `app/app/orders/[orderId]/chat/page.tsx` | |
| `src/routes/app.orders.$orderId.proof.tsx` | `app/app/orders/[orderId]/proof/page.tsx` | |
| `src/routes/app.orders.$orderId.track.tsx` | `app/app/orders/[orderId]/track/page.tsx` | |
| `src/routes/app.orders.$orderId.rate.tsx` | `app/app/orders/[orderId]/rate/page.tsx` | |
| `src/routes/app.orders.$orderId.receipt.tsx` | `app/app/orders/[orderId]/receipt/page.tsx` | |
| `src/routes/app.orders.$orderId.dispute.tsx` | `app/app/orders/[orderId]/dispute/page.tsx` | |
| `src/routes/app.wallet.tsx` | `app/app/wallet/page.tsx` | |
| `src/routes/app.wallet.topup.tsx` | `app/app/wallet/topup/page.tsx` | |
| `src/routes/app.profile.tsx` | `app/app/profile/page.tsx` | |
| `src/routes/app.settings.tsx` | `app/app/settings/page.tsx` | |
| `src/routes/app.referrals.tsx` | `app/app/referrals/page.tsx` | |
| `src/routes/app.notifications.tsx` | `app/app/notifications/page.tsx` | |
| `src/routes/agent.tsx` | `app/agent/layout.tsx` | |
| `src/routes/agent.index.tsx` | `app/agent/page.tsx` | |
| `src/routes/agent.active.tsx` | `app/agent/active/page.tsx` | |
| `src/routes/agent.active.proof.tsx` | `app/agent/active/proof/page.tsx` | |
| `src/routes/agent.tasks.$taskId.tsx` | `app/agent/tasks/[taskId]/page.tsx` | |
| `src/routes/agent.tasks.$taskId.chat.tsx` | `app/agent/tasks/[taskId]/chat/page.tsx` | |
| `src/routes/agent.tasks.$taskId.dispute.tsx` | `app/agent/tasks/[taskId]/dispute/page.tsx` | |
| `src/routes/agent.earnings.tsx` | `app/agent/earnings/page.tsx` | |
| `src/routes/agent.earnings.payout.tsx` | `app/agent/earnings/payout/page.tsx` | |
| `src/routes/agent.disputes.tsx` | `app/agent/disputes/page.tsx` | |
| `src/routes/agent.profile.tsx` | `app/agent/profile/page.tsx` | |
| `src/routes/admin.tsx` | `app/admin/layout.tsx` | |
| `src/routes/admin.index.tsx` | `app/admin/page.tsx` | |
| `src/routes/admin.kyc-review.tsx` | `app/admin/kyc-review/page.tsx` | |
| `src/routes/admin.disputes.tsx` | `app/admin/disputes/page.tsx` | |
| `src/routes/admin.orders.tsx` | `app/admin/orders/page.tsx` | |
| `src/routes/admin.agents.tsx` | `app/admin/agents/page.tsx` | |
| `src/routes/admin.agent-detail.$agentId.tsx` | `app/admin/agent-detail/[agentId]/page.tsx` | |
| `src/routes/admin.clients.tsx` | `app/admin/clients/page.tsx` | |
| `src/routes/admin.client-detail.$clientId.tsx` | `app/admin/client-detail/[clientId]/page.tsx` | |
| `src/routes/admin.payouts.tsx` | `app/admin/payouts/page.tsx` | |
| `src/routes/admin.pricing.tsx` | `app/admin/pricing/page.tsx` | |
| `src/routes/admin.settings.tsx` | `app/admin/settings/page.tsx` | |

---

## 3. API conventions

| TanStack | Next.js |
|---|---|
| `createServerFn({ method: 'POST' }).handler(...)` | **Mutation** → `'use server'` server action; **Query** → server component fetch or route handler |
| `createFileRoute('/api/public/x')({ server: { handlers: { POST } } })` | `app/api/public/x/route.ts` exporting `POST` |
| `requireSupabaseAuth` middleware | `await createServerClient(...).auth.getUser()` at top of action/handler |
| `attachSupabaseAuth` global middleware | **Not needed** — cookies travel automatically with same-origin requests |
| `useServerFn(fn)` + `useQuery` | Server component awaits directly, or client component `useQuery` calls server action |

### 3.1 Server action template
```ts
// app/actions/orders.ts
'use server'
import { createClient } from '@/lib/supabase/server'
import { z } from 'zod'

const Schema = z.object({ orderId: z.string().uuid() })

export async function claimOrder(input: unknown) {
  const data = Schema.parse(input)
  const supabase = await createClient()
  const { data: { user } } = await supabase.auth.getUser()
  if (!user) throw new Error('Unauthorized')
  return supabase.from('orders').update({ agent_id: user.id, status: 'assigned' }).eq('id', data.orderId)
}
```

### 3.2 Route handler (external webhook)
```ts
// app/api/public/webhooks/paystack/route.ts
import { createAdminClient } from '@/lib/supabase/admin'
import { createHmac, timingSafeEqual } from 'crypto'

export async function POST(req: Request) {
  const sig = req.headers.get('x-paystack-signature') ?? ''
  const body = await req.text()
  const expected = createHmac('sha512', process.env.PAYSTACK_SECRET!).update(body).digest('hex')
  if (sig.length !== expected.length || !timingSafeEqual(Buffer.from(sig), Buffer.from(expected))) {
    return new Response('Invalid signature', { status: 401 })
  }
  const supabase = createAdminClient()
  await supabase.from('wallet_txns').insert({ /* ... */ })
  return new Response('ok')
}
```

---

## 4. Supabase rewiring

Delete the TanStack-specific files:
- `src/integrations/supabase/client.ts` → replace with `lib/supabase/client.ts`
- `src/integrations/supabase/client.server.ts` → `lib/supabase/admin.ts`
- `src/integrations/supabase/auth-middleware.ts` → **gone** (replaced by `createClient()` in server contexts)
- `src/integrations/supabase/auth-attacher.ts` → **gone**
- `src/integrations/supabase/types.ts` → keep verbatim

### `lib/supabase/client.ts` (browser)
```ts
import { createBrowserClient } from '@supabase/ssr'
import type { Database } from '@/integrations/supabase/types'

export const supabase = createBrowserClient<Database>(
  process.env.NEXT_PUBLIC_SUPABASE_URL!,
  process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY!,
)
```

### `lib/supabase/server.ts` (server components, actions, route handlers)
```ts
import { createServerClient } from '@supabase/ssr'
import { cookies } from 'next/headers'
import type { Database } from '@/integrations/supabase/types'

export async function createClient() {
  const cookieStore = await cookies()
  return createServerClient<Database>(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY!,
    {
      cookies: {
        getAll: () => cookieStore.getAll(),
        setAll: (toSet) => toSet.forEach(({ name, value, options }) =>
          cookieStore.set(name, value, options)),
      },
    },
  )
}
```

### `lib/supabase/admin.ts` (service role — server only)
```ts
import { createClient } from '@supabase/supabase-js'
import type { Database } from '@/integrations/supabase/types'

export function createAdminClient() {
  return createClient<Database>(
    process.env.SUPABASE_URL!,
    process.env.SUPABASE_SERVICE_ROLE_KEY!,
    { auth: { persistSession: false } },
  )
}
```

### `middleware.ts` (session refresh + role gates)
```ts
import { type NextRequest, NextResponse } from 'next/server'
import { createServerClient } from '@supabase/ssr'

export async function middleware(req: NextRequest) {
  const res = NextResponse.next()
  const supabase = createServerClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY!,
    {
      cookies: {
        getAll: () => req.cookies.getAll(),
        setAll: (toSet) => toSet.forEach(({ name, value, options }) => {
          req.cookies.set(name, value)
          res.cookies.set(name, value, options)
        }),
      },
    },
  )
  const { data: { user } } = await supabase.auth.getUser()

  const pathname = req.nextUrl.pathname
  const protectedPrefixes = ['/app', '/agent', '/admin']
  if (protectedPrefixes.some(p => pathname.startsWith(p)) && !user) {
    return NextResponse.redirect(new URL('/login', req.url))
  }
  if (pathname.startsWith('/admin') && user) {
    const { data } = await supabase.rpc('has_role', { _user_id: user.id, _role: 'admin' })
    if (!data) return NextResponse.redirect(new URL('/app', req.url))
  }
  return res
}

export const config = {
  matcher: ['/((?!_next/static|_next/image|favicon.ico|.*\\.(?:svg|png|jpg|jpeg|gif|webp)$).*)'],
}
```

---

## 5. Head/SEO mapping

| TanStack | Next.js |
|---|---|
| `head: () => ({ meta: [...] })` | `export const metadata: Metadata = { ... }` |
| Dynamic from loaderData | `export async function generateMetadata({ params }) { ... }` |
| `<HeadContent />` in shell | Automatic |
| `<Scripts />` in shell | Automatic |
| JSON-LD via `head().scripts` | `<script type="application/ld+json" dangerouslySetInnerHTML={...} />` in layout/page |
| `ScriptOnce` (no-flash theme) | `<script dangerouslySetInnerHTML={...} />` in `<head>` from `app/layout.tsx` |

---

## 6. Env vars

| TanStack | Next.js |
|---|---|
| `VITE_SUPABASE_URL` | `NEXT_PUBLIC_SUPABASE_URL` |
| `VITE_SUPABASE_PUBLISHABLE_KEY` | `NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY` |
| `VITE_SUPABASE_PROJECT_ID` | `NEXT_PUBLIC_SUPABASE_PROJECT_ID` |
| `SUPABASE_URL` (server) | `SUPABASE_URL` (unchanged) |
| `SUPABASE_SERVICE_ROLE_KEY` (server) | unchanged |
| `LOVABLE_API_KEY` (server) | unchanged (only if you keep Lovable AI Gateway) |

Rule: anything imported by client code must be `NEXT_PUBLIC_*`. Secrets stay bare.

---

## 7. Navigation imports — global swap

| TanStack | Next.js |
|---|---|
| `import { Link } from "@tanstack/react-router"` | `import Link from "next/link"` |
| `<Link to="/x" params={{ id }} />` | `<Link href={\`/x/${id}\`} />` |
| `useNavigate()` | `useRouter()` from `next/navigation` + `router.push()` |
| `useParams()` | `useParams()` from `next/navigation` (string-keyed) |
| `useSearch()` | `useSearchParams()` from `next/navigation` |
| `useRouterState({ select: s => s.location.pathname })` | `usePathname()` from `next/navigation` |
| `createFileRoute('/x')({ component })` | default export from `page.tsx` |
| `Route.useLoaderData()` | server component returns data directly; client → server action |

---

## 8. Things that do NOT port 1:1

| Source | Reason | Action |
|---|---|---|
| `src/server.ts` (h3 SSR error wrapper) | Next.js has its own error UI | Use `app/error.tsx`, `app/global-error.tsx`, `app/not-found.tsx` |
| `src/start.ts` (`createStart` + global middleware) | No equivalent — replaced by `middleware.ts` + per-action checks | Delete |
| `vite.config.ts` | Replaced by `next.config.ts` | Rewrite |
| `src/integrations/supabase/auth-attacher.ts` | Cookie-based sessions need no client attacher | Delete |
| `src/integrations/supabase/auth-middleware.ts` | Replaced by `await createClient().auth.getUser()` in actions | Delete |
| `routeTree.gen.ts` | Auto-gen for TanStack only | Delete |
| `src/lib/api/example.functions.ts` | Server-fn shape | Rewrite as server action |
| `src/components/jomppa/PageTransition.tsx` | Uses `useRouterState` | Swap to `usePathname()` from `next/navigation` |
| `__root.tsx` `seedMockAgents` `useEffect` | Fine to keep — move into a `<Providers>` client wrapper rendered by `app/layout.tsx` |
| `client-verify.tsx` `<head><script>` for camera permission | Move to `metadata` + a client component for the camera logic |

---

## 9. Component port checklist

`src/components/jomppa/*` — most are pure presentational and port without change EXCEPT:

| Component | Change |
|---|---|
| `PageTransition.tsx` | `useRouterState` → `usePathname()` |
| `AdminSidebar.tsx`, `ClientWebSidebar.tsx`, `BottomNav.tsx`, `TabNav.tsx` | `<Link to>` → `<Link href>`; active-state via `usePathname()` |
| `TopAppBar.tsx`, `AppTopBar.tsx` | same nav swap |
| `ChatScreen.tsx` | If you wire realtime, use `supabase` from browser client in a `'use client'` component |
| `TrackMap.tsx` | Wrap in `'use client'`; map libs are browser-only |

Everything in `src/components/ui/*` (shadcn) ports verbatim.

---

## 10. Step-by-step playbook

1. **Bootstrap the Next.js project** (the scaffold in `nextjs-export/` already does this).
2. **Port `src/styles.css` → `app/globals.css` verbatim.** Tailwind v4 syntax is identical.
3. **Copy `src/components/ui/**` and `src/components/jomppa/**`** into `components/`. Apply the swaps from §7 and §9.
4. **Copy `src/lib/mock*.ts`** verbatim — they're browser-only `localStorage` and work as-is. Mark consumers `'use client'`.
5. **Copy `src/integrations/supabase/types.ts`** verbatim. Replace `client.ts` / `client.server.ts` per §4.
6. **Add `middleware.ts`** per §4.
7. **Port routes section-by-section** in this order: public (`/`, `/login`, `/signup`) → `/admin/*` → `/agent/*` → `/app/*`. Each route file is small; the work is mechanical.
8. **Convert `src/lib/orders.functions.ts`** to `app/actions/orders.ts` server actions.
9. **Add `/api/public/webhooks/*`** route handlers for payments / KYC verifier when you wire those.
10. **Replace `mockAuth.ts`** with real Supabase Auth UI calls (`supabase.auth.signInWithPassword`, `.signUp`, `.signInWithOAuth`).
11. **Add storage buckets** in Supabase Studio: `kyc-evidence`, `proof-photos`, `payout-receipts` — all private, with RLS allowing `has_role('admin')` reads and self-uploads.
12. **Wire Vercel** — connect repo, set env vars (§6), deploy.

---

## 11. Gotchas

- **`'use client'` boundary**: any file using `useState`, `useEffect`, browser APIs, or event handlers needs it at top. Most current Jomppa components qualify.
- **Server components are the default** in Next.js App Router — opposite of TanStack. Plan for explicit `'use client'`.
- **Cookies in server components are read-only** during render. Mutations belong in server actions or route handlers.
- **Don't import `lib/supabase/admin.ts` from any file reachable by the client.** Next.js will throw at build time if you do, but be explicit.
- **`generateMetadata` runs on the server only** — no `window`. Build absolute URLs from `headers().get('host')`.
- **Tailwind v4 `@source`** in `globals.css` — point at your `app/**` and `components/**` so classes are detected.