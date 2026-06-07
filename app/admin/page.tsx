import { createClient } from "@/lib/supabase/server";

export default async function AdminDashboard() {
  const supabase = await createClient();
  const [{ count: orders }, { count: agents }, { count: clients }] = await Promise.all([
    supabase.from("orders").select("*", { count: "exact", head: true }),
    supabase.from("agent_profiles").select("*", { count: "exact", head: true }),
    supabase.from("profiles").select("*", { count: "exact", head: true }),
  ]);

  const cards = [
    { label: "Orders", value: orders ?? "—" },
    { label: "Agents", value: agents ?? "—" },
    { label: "Clients", value: clients ?? "—" },
  ];

  return (
    <section>
      <h1 className="t-h1">Admin dashboard</h1>
      <div className="mt-6 grid gap-4 md:grid-cols-3">
        {cards.map((c) => (
          <div key={c.label} className="rounded-2xl border border-border bg-card p-5 shadow-1">
            <p className="t-label text-text-muted">{c.label}</p>
            <p className="t-h2 mt-1">{c.value}</p>
          </div>
        ))}
      </div>
    </section>
  );
}