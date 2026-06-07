import Link from "next/link";

export default function AgentShell({ children }: { children: React.ReactNode }) {
  return (
    <div className="min-h-screen bg-background">
      <header className="border-b border-border bg-surface">
        <nav className="mx-auto flex max-w-5xl items-center gap-6 px-4 py-3 t-body-sm">
          <Link href="/agent" className="font-bold">Agent</Link>
          <Link href="/agent/active">Active</Link>
          <Link href="/agent/earnings">Earnings</Link>
          <Link href="/agent/profile" className="ml-auto">Profile</Link>
        </nav>
      </header>
      <main className="mx-auto max-w-5xl px-4 py-6">{children}</main>
    </div>
  );
}