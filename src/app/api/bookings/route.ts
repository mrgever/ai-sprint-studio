import { NextResponse } from "next/server";
import {
  sendBookingConfirmationEmail,
  sendInternalAlertEmail,
} from "@/lib/email";
import { createSupabaseAdminClient } from "@/lib/supabase/admin";
import { bookingSchema } from "@/lib/validation";

export async function POST(request: Request) {
  try {
    const payload = await request.json();
    const parsed = bookingSchema.safeParse(payload);

    if (!parsed.success) {
      return NextResponse.json(
        { error: "Invalid booking payload." },
        { status: 400 },
      );
    }

    const admin = createSupabaseAdminClient();
    const { data, error } = await admin
      .from("bookings")
      .insert({
        ...parsed.data,
        status: "new",
      })
      .select("*")
      .single();

    if (error) {
      return NextResponse.json(
        { error: "Failed to save booking." },
        { status: 500 },
      );
    }

    await Promise.allSettled([
      sendBookingConfirmationEmail(parsed.data),
      sendInternalAlertEmail({
        subject: `New booking: ${parsed.data.course}`,
        html: `<p><strong>Name:</strong> ${parsed.data.name}</p><p><strong>Email:</strong> ${parsed.data.email}</p><p><strong>Phone:</strong> ${parsed.data.phone}</p><p><strong>Course:</strong> ${parsed.data.course}</p>`,
      }),
    ]);

    return NextResponse.json({ ok: true, booking: data });
  } catch {
    return NextResponse.json(
      { error: "Unexpected server error." },
      { status: 500 },
    );
  }
}
