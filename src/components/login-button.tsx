"use client";

import { createSupabaseBrowserClient } from "@/lib/supabase/browser";

export function LoginButton({ redirectTo }: { redirectTo: string }) {
  async function handleLogin() {
    const supabase = createSupabaseBrowserClient();
    const origin = window.location.origin;

    await supabase.auth.signInWithOAuth({
      provider: "google",
      options: {
        redirectTo: `${origin}/auth/callback?next=${encodeURIComponent(redirectTo)}`,
      },
    });
  }

  return (
    <button className="button-primary w-full cursor-pointer" onClick={handleLogin} type="button">
      Continue with Google
    </button>
  );
}
