import Link from "next/link";

export default function AdminShell({ children }: { children: React.ReactNode }) {
  return (
    <div className="min-h-screen flex bg-background">
      <aside className="w-60 shrink-0 border-r border-border bg-surface p-4">
        <p className="t-label mb-4 text-text-muted">Admin</p>
        <nav className="flex flex-col gap-1 t-body-sm">
          <Link href="/admin" className="rounded-lg px-3 py-2 hover:bg-muted">Dashboard</Link>
          <Link href="/admin/kyc-review" className="rounded-lg px-3 py-2 hover:bg-muted">KYC review</Link>
          <Link href="/admin/disputes" className="rounded-lg px-3 py-2 hover:bg-muted">Disputes</Link>
          <Link href="/admin/orders" className="rounded-lg px-3 py-2 hover:bg-muted">Orders</Link>
          <Link href="/admin/agents" className="rounded-lg px-3 py-2 hover:bg-muted">Agents</Link>
          <Link href="/admin/clients" className="rounded-lg px-3 py-2 hover:bg-muted">Clients</Link>
          <Link href="/admin/payouts" className="rounded-lg px-3 py-2 hover:bg-muted">Payouts</Link>
          <Link href="/admin/pricing" className="rounded-lg px-3 py-2 hover:bg-muted">Pricing</Link>
          <Link href="/admin/settings" className="rounded-lg px-3 py-2 hover:bg-muted">Settings</Link>
        </nav>
      </aside>
      <main className="flex-1 min-w-0 p-6 lg:p-8">{children}</main>
    </div>
  );
}