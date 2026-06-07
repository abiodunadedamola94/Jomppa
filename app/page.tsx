import Link from "next/link";

export default function HomePage() {
  return (
    <main className="min-h-screen bg-gradient-hero">
      <div className="mx-auto max-w-3xl px-6 py-24 text-center">
        <h1 className="t-display text-balance">Jomppa</h1>
        <p className="t-body-lg mt-4 text-muted-foreground">
          Errands, deliveries and home services across Nigeria — booked from anywhere in the world.
        </p>
        <div className="mt-10 flex flex-wrap justify-center gap-3">
          <Link href="/login" className="rounded-2xl bg-primary px-6 py-3 text-primary-foreground shadow-glow">Sign in</Link>
          <Link href="/signup" className="rounded-2xl border border-border px-6 py-3 text-foreground">Create account</Link>
        </div>
        <p className="t-caption mt-12 text-text-muted">
          Next.js scaffold — see <code>nextjs-export/README.md</code> for the port checklist.
        </p>
      </div>
    </main>
  );
}