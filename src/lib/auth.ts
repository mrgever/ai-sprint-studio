export function isAdminEmail(email?: string | null) {
  if (!email) {
    return false;
  }

  const raw = process.env.ADMIN_EMAILS ?? "";
  const allowlist = raw
    .split(",")
    .map((entry) => entry.trim().toLowerCase())
    .filter(Boolean);

  if (!allowlist.length) {
    return false;
  }

  return allowlist.includes(email.toLowerCase());
}
