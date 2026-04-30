import { LoginButton } from "@/components/login-button";

type LoginPageProps = {
  searchParams: Promise<{
    redirect?: string;
  }>;
};

export default async function LoginPage({ searchParams }: LoginPageProps) {
  const params = await searchParams;
  const redirect = params.redirect ?? "/admin";

  return (
    <div className="section-shell flex min-h-[70vh] items-center justify-center pb-24">
      <div className="w-full max-w-lg rounded-[2rem] border border-black/6 bg-white p-10 text-center shadow-[0_20px_60px_rgba(15,23,42,0.06)]">
        <p className="text-sm uppercase tracking-[0.28em] text-neutral-500">
          Admin Access
        </p>
        <h1 className="mt-4 font-serif text-4xl tracking-tight text-neutral-950">
          Sign in with Google
        </h1>
        <p className="mt-4 text-neutral-600">
          The admin dashboard is protected through Supabase Google OAuth.
        </p>
        <div className="mt-8">
          <LoginButton redirectTo={redirect} />
        </div>
      </div>
    </div>
  );
}
