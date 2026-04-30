import { NextResponse } from "next/server";
import { sendInternalAlertEmail } from "@/lib/email";
import { createSupabaseAdminClient } from "@/lib/supabase/admin";
import { companyLeadSchema } from "@/lib/validation";

export async function POST(request: Request) {
  try {
    const payload = await request.json();
    const parsed = companyLeadSchema.safeParse(payload);

    if (!parsed.success) {
      return NextResponse.json(
        { error: "Invalid workshop inquiry payload." },
        { status: 400 },
      );
    }

    const admin = createSupabaseAdminClient();
    const { data, error } = await admin
      .from("company_leads")
      .insert({
        ...parsed.data,
        status: "new",
      })
      .select("*")
      .single();

    if (error) {
      return NextResponse.json(
        { error: "Failed to save company lead." },
        { status: 500 },
      );
    }

    await sendInternalAlertEmail({
      subject: `New company lead: ${parsed.data.company}`,
      html: `<p><strong>Name:</strong> ${parsed.data.name}</p><p><strong>Email:</strong> ${parsed.data.email}</p><p><strong>Company:</strong> ${parsed.data.company}</p><p><strong>Team Size:</strong> ${parsed.data.teamSize}</p><p><strong>Goals:</strong> ${parsed.data.goals}</p>`,
    });

    return NextResponse.json({ ok: true, lead: data });
  } catch {
    return NextResponse.json(
      { error: "Unexpected server error." },
      { status: 500 },
    );
  }
}
