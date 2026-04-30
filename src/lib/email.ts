import { Resend } from "resend";

const resend = process.env.RESEND_API_KEY
  ? new Resend(process.env.RESEND_API_KEY)
  : null;

const from =
  process.env.RESEND_FROM_EMAIL ??
  "AI Sprint Studio <onboarding@resend.dev>";
const adminInbox = process.env.ADMIN_NOTIFICATION_EMAIL;

export async function sendBookingConfirmationEmail({
  name,
  email,
  course,
}: {
  name: string;
  email: string;
  course: string;
}) {
  if (!resend) {
    return;
  }

  await resend.emails.send({
    from,
    to: email,
    subject: "Your AI Sprint Studio booking is confirmed",
    html: `<p>Hi ${name},</p><p>Your booking for <strong>${course}</strong> has been received.</p><p>We will contact you with next steps shortly.</p>`,
  });
}

export async function sendInternalAlertEmail({
  subject,
  html,
}: {
  subject: string;
  html: string;
}) {
  if (!resend || !adminInbox) {
    return;
  }

  await resend.emails.send({
    from,
    to: adminInbox,
    subject,
    html,
  });
}
