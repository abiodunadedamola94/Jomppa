# Jomppa — PRD Gap Analysis

**Status:** Inferred from `docs/architecture.md`, the current route tree, and the mock data layer. No external PRD was provided.
**Audience:** Product lead + senior eng handoff.
**Date:** 2026-06-06

---

## 1. Inferred product scope

Jomppa is a 3-sided marketplace connecting Nigerians abroad ("diaspora clients") with local Nigerian agents to run errands, deliveries, and home services, governed by an internal admin/ops team.

| Role | Surface | Primary jobs |
|---|---|---|
| **Client** (diaspora) | Web + PWA (`/app/*`) | Book errands/courier, fund wallet (FX), track agent, chat, dispute, rate |
| **Agent** (local) | Mobile-first web (`/agent/*`) | Accept jobs, navigate, upload proof, chat, request payout |
| **Admin** (ops) | Web (`/admin/*`) | KYC review, dispute arbitration, agent vetting, payouts, pricing, audit |

Cross-cutting: NIN/BVN KYC, NDPR compliance, NGN-first pricing with FX in, Paystack/Flutterwave out, WhatsApp + SMS notifications, offline-first agent capture.

---

## 2. Implementation status matrix

Legend: **B** = Built (UI + working data), **U** = UI-only (mock/localStorage), **P** = Partial, **M** = Missing.

### 2.1 Client app (`/app/*`)

| Capability | Status | Notes |
|---|---|---|
| Home / service discovery | U | `app.index.tsx` against `mockContent` |
| Book errand | U | `app.book-errand.tsx`, draft persisted to localStorage |
| Book courier | U | `app.book-courier.tsx` |
| Order list | U | `app.orders.index.tsx` reads `mockOrders` |
| Order detail + lifecycle | U | `app.orders.$orderId.tsx` |
| Live track (map) | P | `TrackMap` component exists, no real geocoding |
| Chat | U | `ChatScreen` over localStorage, no realtime |
| Proof viewer | U | `ProofPhotoViewer`, no S3/storage bucket |
| Receipt | U | Static render |
| Rate agent | U | Writes to `mockOrders` |
| Dispute open | U | `mockDisputes` |
| Wallet balance + topup | U | `mockWallet`, no Paystack/FX |
| Referrals | U | Static |
| KYC submit (NIN + selfie + docs) | U | `client-verify.tsx`, 3-doc upload to dataURL |
| Notifications | U | Static list |
| Profile / settings | U | localStorage |

### 2.2 Agent app (`/agent/*`)

| Capability | Status | Notes |
|---|---|---|
| Available jobs feed | U | `agent.index.tsx` |
| Active task | U | `agent.active.tsx` |
| Proof upload (offline-capable) | P | `offlineQueue.ts` (IndexedDB) wired, no sync endpoint |
| Task chat | U | Same `ChatScreen` |
| Task dispute | U | |
| Earnings + payout request | U | `mockPayouts` |
| Profile / online toggle | U | `OnlineToggle` |

### 2.3 Admin console (`/admin/*`)

| Capability | Status | Notes |
|---|---|---|
| Dashboard | U | `admin.index.tsx` |
| Orders list | U | |
| Agents list + detail | U | |
| Clients list + detail | U | Dual audit timeline (auto vs admin) **B** |
| KYC review queue | U | `admin.kyc-review.tsx` with quick-audit detail + evidence modal |
| Disputes (24h window) | U | Now references KYC evidence per recent work |
| Payouts approval | U | |
| Pricing rules | U | Backend `pricing_rules` exists but UI reads mock |
| Settings (roles) | U | `mockAdminUser` |
| Audit log | P | `mockAuditLog` only |

### 2.4 Auth & onboarding

| Capability | Status | Notes |
|---|---|---|
| Splash / welcome / country / onboarding | U | Pure UI |
| Signup (client) | U | `mockAuth` |
| Signup (agent) | U | `mockAuth` |
| Login | U | `mockAuth` infers role from email substring |
| Forgot password | U | Static |
| OTP verify | U | `OtpInput` is UI-only |
| Diaspora setup | U | |
| Role-based redirect | U | `homeForRole()` |
| Real Supabase Auth wiring | **M** | Tables + RLS ready; no UI bound to it |
| Google/Apple SSO | **M** | Not configured |
| SMS OTP (Termii) | **M** | |

### 2.5 Backend (Supabase)

Schema present (13 tables): `agent_profiles`, `chat_messages`, `chat_threads`, `cities`, `disputes`, `order_events`, `orders`, `pricing_rules`, `profiles`, `ratings`, `user_roles`, `wallet_txns`, `wallets`. Plus `public_pricing` and `available_orders` views.

RLS hardening (per `mem://security`):
- `user_roles`: writes blocked client-side; `has_role()` SECURITY DEFINER ✓
- `agent_profiles`: KYC fields admin-only ✓
- `ratings`: scoped to participants/admins ✓
- `pricing_rules`: margin fields hidden behind `public_pricing` view ✓
- `orders`: assigning-status leak fixed via `available_orders` view ✓

Backend gaps:
- **No storage buckets exist** → KYC evidence (NIN photo, selfie, docs), proof photos, payout receipts have nowhere to live in production.
- **No edge functions / server functions yet** — only `src/lib/orders.functions.ts` skeleton.
- **No realtime subscriptions wired** for chat or order status.
- **No DB triggers** beyond `handle_new_user` (auth → profile/role/wallet bootstrap).
- **No `audit_log` table** — admin actions are mock-only.
- **No `kyc_submissions` table** — client KYC is mock-only; agent KYC fields live on `agent_profiles` but no client-side equivalent.
- **No payments tables** (paystack refs, FX rates, payouts ledger).

### 2.6 External integrations (per architecture.md)

| Integration | Status |
|---|---|
| Paystack (NGN) | M |
| Flutterwave (multi-ccy) | M |
| PayPal (diaspora) | M |
| Termii / AfricasTalking (SMS/OTP) | M |
| Firebase Cloud Messaging | M |
| Twilio / 360dialog WhatsApp | M |
| Google Maps Platform | M |
| Smile Identity / Youverify (NIN/BVN) | M |
| S3 / Cloudinary | M (no bucket yet) |
| Real FX (ExchangeRate-API) | M |

---

## 3. Production-readiness gaps (ranked)

1. **Auth swap** — replace `mockAuth.ts` with real Supabase Auth + the existing `handle_new_user` trigger. Everything downstream depends on `auth.uid()`.
2. **Storage buckets** — create `kyc-evidence` (private, admin-only), `proof-photos` (private, order-scoped), `payout-receipts` (private). Without this, KYC and proof flows cannot ship.
3. **`kyc_submissions` + `audit_log` tables** — required for KYC review queue and dispute evidence to be real.
4. **Payments** — Paystack (NGN topup) + Flutterwave (diaspora cards) via signed webhooks at `/api/public/webhooks/*`.
5. **Real geocoding** — Google Places autocomplete in `NigerianAddressInput`, Directions API in `TrackMap`.
6. **Realtime** — Supabase Realtime on `chat_messages` + `order_events`.
7. **Offline sync endpoint** — pair `offlineQueue.ts` with a server fn that drains the IndexedDB queue.
8. **SMS OTP** — Termii via server fn (signup + sensitive actions).
9. **NIN/BVN verification** — Smile Identity webhook → flips `agent_profiles.kyc_status`.
10. **Push (FCM) + WhatsApp** — order-status fan-out.
11. **Admin route guards** — currently unguarded; add `_authenticated` layout + role check via `has_role()`.
12. **NDPR compliance** — consent screen, data-export server fn, account deletion cascade.

---

## 4. Security posture

**Hardened (DB layer):** see `mem://security`. All identified data-leak findings resolved.

**Outstanding (app layer):**
- All `/admin/*` and `/agent/*` routes are publicly reachable — RLS is the only real defense. Acceptable for a prototype; **must be gated before production**.
- `mockAuth` stores role in localStorage and infers it from email substring. Real Supabase Auth + `user_roles` + `has_role()` is the planned replacement.
- No CSRF concerns yet (no real auth/cookies). Once on `@supabase/ssr` cookie auth, ensure server actions verify origin.
- KYC evidence currently lives in localStorage as dataURLs. Migrate to a private bucket with signed-URL access scoped via RLS to `has_role('admin')`.

---

## 5. Recommended production sequencing

**Sprint 1 — Make auth real**
1. Swap `mockAuth.ts` for `@supabase/ssr` (or TanStack's `auth-middleware` if staying here).
2. Add `_authenticated` layout + role gates for `/admin/*` and `/agent/*`.
3. Create `kyc_submissions` + `audit_log` tables; storage bucket `kyc-evidence`.
4. Bind `client-verify.tsx` to real Supabase Storage upload + insert.

**Sprint 2 — Make money move**
5. Paystack server fns + `/api/public/webhooks/paystack`.
6. `wallet_txns` ledger writes.
7. Payout request → admin approval → Paystack Transfers.

**Sprint 3 — Make orders real**
8. Bind `orders.functions.ts` for create/claim/complete.
9. Realtime on chat + order_events.
10. Storage `proof-photos`; wire `ProofPhotoViewer` to signed URLs.

**Sprint 4 — Trust & comms**
11. Termii OTP at signup + on sensitive actions.
12. FCM push + WhatsApp templates.
13. Smile Identity NIN/BVN webhook.
14. Google Maps Places + Directions.

**Sprint 5 — Compliance & polish**
15. NDPR consent + data export.
16. Real audit log surfacing in `admin.client-detail` / `admin.agent-detail`.
17. Offline sync drain endpoint.