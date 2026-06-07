import { createClient } from "@/lib/supabase/server";

export default async function ClientHome() {
  const supabase = await createClient();
  const { data: { user } } = await supabase.auth.getUser();
  return (
    <section>
      <h1 className="t-h1">Welcome{user?.email ? `, ${user.email}` : ""}</h1>
      <p className="t-body mt-2 text-muted-foreground">
        Port the remaining client routes from <code>src/routes/app.*.tsx</code> per
        <code> docs/nextjs-migration-guide.md §2</code>.
      </p>
    </section>
  );
}