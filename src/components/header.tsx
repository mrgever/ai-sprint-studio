import Link from "next/link";
import type { User } from "@supabase/supabase-js";

const navItems = [
  { href: "/", label: "Home" },
  { href: "/courses", label: "Courses" },
  { href: "/book", label: "Book" },
  { href: "/company", label: "Company" },
  { href: "/admin", label: "Admin" },
];

export function Header({ user }: { user: User | null }) {
  return (
    <header className="sticky top-0 z-50 border-b border-black/6 bg-white/80 backdrop-blur-xl">
      <div className="mx-auto flex h-20 w-full max-w-7xl items-center justify-between px-6 lg:px-10">
        <Link href="/" className="flex items-center gap-3">
          <span className="inline-flex h-10 w-10 items-center justify-center rounded-2xl bg-neutral-950 text-sm font-bold text-white">
            AI
          </span>
          <div>
            <p className="font-semibold tracking-tight text-neutral-950">
              AI Sprint Studio
            </p>
            <p className="text-xs uppercase tracking-[0.22em] text-neutral-500">
              Training and workshops
            </p>
          </div>
        </Link>
        <nav className="hidden items-center gap-8 text-sm text-neutral-600 md:flex">
          {navItems.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="transition-colors hover:text-neutral-950"
            >
              {item.label}
            </Link>
          ))}
        </nav>
        {user ? (
          <form action="/api/auth/signout" method="post">
            <button className="button-secondary cursor-pointer" type="submit">
              Sign out
            </button>
          </form>
        ) : (
          <Link href="/login?redirect=/admin" className="button-secondary">
            Sign in
          </Link>
        )}
      </div>
    </header>
  );
}
