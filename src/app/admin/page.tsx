import { redirect } from "next/navigation";
import { AdminTables } from "@/components/admin-tables";
import { isAdminEmail } from "@/lib/auth";
import { createSupabaseAdminClient } from "@/lib/supabase/admin";
import { createSupabaseServerClient } from "@/lib/supabase/server";

export const dynamic = "force-dynamic";

export default async function AdminPage() {
  const supabase = await createSupabaseServerClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) {
    redirect("/login?redirect=/admin");
  }

  if (!isAdminEmail(user.email)) {
    return (
      <div className="section-shell pb-24">
        <div className="rounded-[2rem] border border-amber-200 bg-amber-50 p-8 text-amber-900">
          <h1 className="text-2xl font-semibold">Access restricted</h1>
          <p className="mt-3 max-w-2xl">
            Your Google account is authenticated, but it is not included in the
            <code className="mx-1 rounded bg-amber-100 px-2 py-1">
              ADMIN_EMAILS
            </code>
            allowlist.
          </p>
        </div>
      </div>
    );
  }

  const admin = createSupabaseAdminClient();

  const [{ data: bookings, error: bookingsError }, { data: leads, error: leadsError }] =
    await Promise.all([
      admin
        .from("bookings")
        .select("*")
        .order("created_at", { ascending: false }),
      admin
        .from("company_leads")
        .select("*")
        .order("created_at", { ascending: false }),
    ]);

  return (
    <div className="section-shell pb-24">
      <div className="mb-12 flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
        <div>
          <p className="text-sm uppercase tracking-[0.28em] text-neutral-500">
            Dashboard
          </p>
          <h1 className="mt-3 font-serif text-4xl tracking-tight text-neutral-950">
            Admin overview
          </h1>
          <p className="mt-3 text-neutral-600">
            View all bookings and company workshop leads in one place.
          </p>
        </div>
        <div className="rounded-full border border-black/8 bg-white px-4 py-2 text-sm text-neutral-600">
          Signed in as {user.email}
        </div>
      </div>
      <AdminTables
        bookings={bookings ?? []}
        leads={leads ?? []}
        bookingsError={bookingsError?.message}
        leadsError={leadsError?.message}
      />
    </div>
  );
}
